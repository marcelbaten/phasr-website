import { REDIRECT_URI, TOKEN_URL, isCodeVerifier, isOpaque, json } from "@/lib/garmin/oauth";

export const dynamic = "force-dynamic";

const MAX_BODY = 16_384;
/** Wat we uitgeven moet de app later ook weer mogen terugsturen. */
const MAX_TOKEN = 8192;
const TIMEOUT_MS = 15_000;

// Eenvoudige rem per adres, alleen in het geheugen van deze server. Garmins limiet
// geldt voor alle gebruikers samen, dus één beller mag hem niet opmaken.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 10;
const recent = new Map<string, number[]>();

function isTooBusy(address: string, now = Date.now()) {
  for (const [key, times] of recent) {
    if (times[times.length - 1] <= now - WINDOW_MS) recent.delete(key);
  }
  const times = (recent.get(address) ?? []).filter((t) => t > now - WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(address, [...times, now]);
  return false;
}

/** Leest het verzoek van de app. Alleen inloggen en verversen zijn toegestaan. */
function grantFrom(body: Record<string, unknown>): Record<string, string> | null {
  if (body.grant_type === "authorization_code" && isOpaque(body.code, 2048) && isCodeVerifier(body.code_verifier)) {
    return {
      grant_type: "authorization_code",
      code: body.code,
      code_verifier: body.code_verifier,
      redirect_uri: REDIRECT_URI,
    };
  }
  if (body.grant_type === "refresh_token" && isOpaque(body.refresh_token, MAX_TOKEN)) {
    return { grant_type: "refresh_token", refresh_token: body.refresh_token };
  }
  return null;
}

/** Ruilt een inlogcode om voor sleutels, of ververst ze. */
export async function POST(req: Request) {
  // Een gewoon webformulier kan dit type niet sturen, en andere sites krijgen geen toestemming.
  if (!req.headers.get("content-type")?.startsWith("application/json")) {
    return json({ error: "invalid_request" }, 415);
  }
  if (isTooBusy(req.headers.get("x-real-ip") ?? "onbekend")) {
    return json({ error: "too_many_requests" }, 429, { "Retry-After": "60" });
  }

  let grant: Record<string, string> | null = null;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY) return json({ error: "invalid_request" }, 413);
    const body = JSON.parse(text);
    if (body && typeof body === "object") grant = grantFrom(body);
  } catch {
    // Ongeldige JSON: hieronder afgewezen.
  }
  if (!grant) return json({ error: "invalid_request" }, 400);

  const clientId = process.env.GARMIN_CLIENT_ID;
  const clientSecret = process.env.GARMIN_CLIENT_SECRET;
  if (!clientId || !clientSecret) return json({ error: "not_configured" }, 503);

  let status: number;
  let retryAfter: string | null;
  let data: Record<string, unknown> | null;
  try {
    const res = await fetch(TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ ...grant, client_id: clientId, client_secret: clientSecret }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    status = res.status;
    retryAfter = res.headers.get("retry-after");
    data = await res.json().catch(() => null);
  } catch {
    return json({ error: "garmin_unreachable" }, 502);
  }

  if (status === 200 && isOpaque(data?.access_token, MAX_TOKEN) && isOpaque(data?.refresh_token, MAX_TOKEN)) {
    return json({
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_in: data.expires_in,
      refresh_token_expires_in: data.refresh_token_expires_in,
    });
  }

  if (status === 429) {
    const seconds = /^\d{1,5}$/.test(retryAfter ?? "") ? retryAfter! : "60";
    return json({ error: "too_many_requests" }, 429, { "Retry-After": seconds });
  }

  const reason = typeof data?.error === "string" && /^[a-z_]{1,40}$/.test(data.error) ? data.error : "onbekend";
  // Alleen bij deze twee moet de gebruiker opnieuw inloggen. Een fout in onze eigen
  // instellingen mag niet iedereen ontkoppelen.
  if (status < 500 && (reason === "invalid_grant" || reason === "invalid_token")) {
    return json({ error: "invalid_grant" }, 401);
  }
  // Nooit de inhoud loggen, alleen de soort fout.
  console.error(`Garmin-sleutels: status ${status}, fout ${reason}`);
  return json({ error: "garmin_error" }, 502);
}

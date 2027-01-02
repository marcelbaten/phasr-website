import { AUTHORIZE_URL, REDIRECT_URI, isCodeChallenge, isState, json, redirect } from "@/lib/garmin/oauth";

export const dynamic = "force-dynamic";

/** Stuurt de app door naar Garmins inlogpagina. Zo hoeft de Client ID niet in de app. */
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const challenge = params.get("code_challenge");
  const state = params.get("state");
  if (!isCodeChallenge(challenge) || !isState(state)) {
    return json({ error: "invalid_request" }, 400);
  }

  const clientId = process.env.GARMIN_CLIENT_ID;
  if (!clientId) return json({ error: "not_configured" }, 503);

  const url = new URL(AUTHORIZE_URL);
  url.search = new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    code_challenge: challenge,
    code_challenge_method: "S256",
    redirect_uri: REDIRECT_URI,
    state,
  }).toString();
  return redirect(url.toString());
}

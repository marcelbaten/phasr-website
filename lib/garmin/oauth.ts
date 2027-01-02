// Inloggen bij Garmin (OAuth2 met PKCE) voor de Phasr-app.
//
// De server voegt alleen de gegevens toe die niet in de app mogen staan. Hij
// bewaart niets, en codes en sleutels komen nooit in een logboek.

export const AUTHORIZE_URL = "https://connect.garmin.com/oauth2Confirm";
export const TOKEN_URL = "https://connectapi.garmin.com/di-oauth2-service/oauth/token";

/** Moet precies gelijk zijn aan de redirect URL in het Garmin-portaal. */
export const REDIRECT_URI = "https://www.gophasr.com/api/garmin/callback";

/** Hiermee gaat het inlogvenster terug naar de app. */
export const APP_CALLBACK = "phasr://garmin";

const PRIVATE_HEADERS = {
  "Cache-Control": "no-store",
  "Referrer-Policy": "no-referrer",
  "X-Robots-Tag": "noindex",
};

export function json(body: unknown, status = 200, headers: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { ...PRIVATE_HEADERS, ...headers } });
}

export function redirect(location: string) {
  return new Response(null, { status: 302, headers: { ...PRIVATE_HEADERS, Location: location } });
}

/** SHA-256 in base64url: altijd 43 tekens. */
export const isCodeChallenge = (v: unknown): v is string =>
  typeof v === "string" && /^[A-Za-z0-9_-]{43}$/.test(v);

export const isCodeVerifier = (v: unknown): v is string =>
  typeof v === "string" && /^[A-Za-z0-9._~-]{43,128}$/.test(v);

export const isState = (v: unknown): v is string =>
  typeof v === "string" && /^[A-Za-z0-9_-]{16,128}$/.test(v);

/** Codes en sleutels van Garmin: de vorm staat niet vast, dus alleen zichtbare tekens. */
export const isOpaque = (v: unknown, max: number): v is string =>
  typeof v === "string" && v.length <= max && /^[\x21-\x7e]+$/.test(v);

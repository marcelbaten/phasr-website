import { APP_CALLBACK, isOpaque, isState, redirect } from "@/lib/garmin/oauth";

export const dynamic = "force-dynamic";

/**
 * Garmin stuurt de gebruiker hierheen na het inloggen; wij sturen door naar de app.
 * De code is eenmalig en werkt alleen samen met de geheime code die de app zelf heeft.
 */
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const code = params.get("code");
  const state = params.get("state");

  const back = new URLSearchParams();
  if (isState(state)) back.set("state", state);
  if (isOpaque(code, 2048)) back.set("code", code);
  // Geen code: de gebruiker gaf geen toestemming, of Garmin meldde een fout.
  else back.set("error", "access_denied");
  return redirect(`${APP_CALLBACK}?${back}`);
}

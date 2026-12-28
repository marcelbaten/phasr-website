"use client";

import { useState, useEffect } from "react";
import { Analytics } from "@vercel/analytics/next";
import { useLanguage } from "@/lib/i18n/LanguageContext";

// Nieuwe sleutel: wie eerder op "Accepteren" klikte, deed dat bij een banner die
// zei dat er niets werd gemeten. Die keuze telt dus niet als toestemming.
const CONSENT_KEY = "analytics-consent";
const OPEN_EVENT = "phasr:open-consent";

/** Opent de banner opnieuw, zodat je je keuze kunt wijzigen (link in de footer). */
export const openConsent = () => window.dispatchEvent(new Event(OPEN_EVENT));

const hasConsent = () => localStorage.getItem(CONSENT_KEY) === "accepted";

export default function CookieBanner() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    localStorage.removeItem("cookie-consent");
    setAnalytics(hasConsent());
    if (!localStorage.getItem(CONSENT_KEY)) setVisible(true);

    const open = () => setVisible(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const choose = (accepted: boolean) => {
    localStorage.setItem(CONSENT_KEY, accepted ? "accepted" : "declined");
    if (accepted) setAnalytics(true);
    setVisible(false);
  };

  return (
    <>
      {/* Pas laden na toestemming. Na intrekken blijft het script tot de volgende
          keer laden in de pagina staan, maar beforeSend houdt alles tegen. */}
      {analytics && (
        <Analytics beforeSend={(event) => (hasConsent() ? event : null)} />
      )}

      {visible && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-sm z-50">
          <div className="glass rounded-2xl p-5 border border-white/10 shadow-2xl">
            <p className="text-white text-sm font-semibold mb-1">
              {t.cookieBanner.title}
            </p>
            <p className="text-white/60 text-xs leading-relaxed mb-4">
              {t.cookieBanner.text}{" "}
              <a href="/cookies" className="underline hover:text-white">
                {t.cookieBanner.more}
              </a>
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => choose(true)}
                className="flex-1 bg-accent hover:bg-accent-hover text-white text-xs font-semibold py-2.5 rounded-xl transition-colors"
              >
                {t.cookieBanner.accept}
              </button>
              <button
                onClick={() => choose(false)}
                className="flex-1 border border-white/40 hover:border-white/70 text-white text-xs font-semibold py-2.5 rounded-xl transition-colors"
              >
                {t.cookieBanner.decline}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

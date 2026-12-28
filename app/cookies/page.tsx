"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const content = {
  en: {
    title: "Cookie Policy",
    updated: "Last updated: December 28, 2026",
    sections: [
      {
        heading: "What are cookies?",
        body: "Cookies are small text files stored on your device by your browser. Some websites also use browser storage (such as localStorage) to store small pieces of data locally. We use the latter on this website.",
      },
      {
        heading: "What we store",
        body: "We store at most two items in your browser: your choice about website statistics (accepted or declined) and the language you pick. Both are kept in localStorage so we do not have to ask again on every visit. They are not tracking cookies and are not sent to us.",
      },
      {
        heading: "Website statistics",
        body: "If you accept, we use Vercel Web Analytics to see how many people visit our website and which pages they view. It records the page, the website you came from, the time, your country, region and city, and your device type, operating system and browser. It places no cookies. Vercel recognises visits with a code derived from the technical data of your request, which is discarded after 24 hours. We cannot see who you are. If you decline, the measuring script is not loaded. We use no advertising cookies or scripts.",
      },
      {
        heading: "Changes",
        body: "If we want to measure more or use another tool, we will update this policy and ask for your consent again first.",
      },
      {
        heading: "Your choices",
        body: "You can change your choice at any time with \"Analytics preference\" at the bottom of every page. If you clear your browser storage, your language and choice are reset and we will ask you again on your next visit.",
      },
      {
        heading: "Contact",
        body: "Questions about our use of cookies? Email us at support@gophasr.com.",
      },
    ],
  },
  nl: {
    title: "Cookiebeleid",
    updated: "Laatste update: 28 december 2026",
    sections: [
      {
        heading: "Wat zijn cookies?",
        body: "Cookies zijn kleine tekstbestanden die door je browser op je apparaat worden opgeslagen. Sommige websites maken ook gebruik van browseropslag (zoals localStorage) om kleine hoeveelheden gegevens lokaal op te slaan. Wij gebruiken dit laatste op onze website.",
      },
      {
        heading: "Wat wij opslaan",
        body: "We slaan hooguit twee dingen op in je browser: je keuze over websitestatistieken (geaccepteerd of geweigerd) en de taal die je kiest. Beide staan in localStorage, zodat we het niet bij elk bezoek opnieuw hoeven te vragen. Het zijn geen trackingcookies en ze worden niet naar ons gestuurd.",
      },
      {
        heading: "Websitestatistieken",
        body: "Als je akkoord gaat, gebruiken we Vercel Web Analytics om te zien hoeveel mensen onze website bezoeken en welke pagina's ze bekijken. Vastgelegd worden de pagina, de website waar je vandaan komt, het tijdstip, je land, regio en stad, en je type apparaat, besturingssysteem en browser. Er worden geen cookies geplaatst. Vercel herkent een bezoek aan een code die is afgeleid van de technische gegevens van je verzoek en die na 24 uur wordt weggegooid. We zien niet wie je bent. Weiger je, dan wordt het meetscript niet geladen. We gebruiken geen reclamecookies of -scripts.",
      },
      {
        heading: "Wijzigingen",
        body: "Willen we meer meten of een ander hulpmiddel gebruiken, dan passen we dit beleid aan en vragen we eerst opnieuw om je toestemming.",
      },
      {
        heading: "Jouw keuzes",
        body: "Je kunt je keuze altijd wijzigen via \"Voorkeur voor statistieken\" onderaan elke pagina. Wis je de browseropslag, dan worden je taal en keuze gewist en vragen we het bij je volgende bezoek opnieuw.",
      },
      {
        heading: "Contact",
        body: "Vragen over ons gebruik van cookies? Stuur een e-mail naar support@gophasr.com.",
      },
    ],
  },
};

export default function CookiesPage() {
  const { locale } = useLanguage();
  const c = content[locale] ?? content.en;

  return (
    <main className="bg-navy-deeper min-h-screen">
      <Navbar />

      <section className="max-w-3xl mx-auto px-6 py-24">
        <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">
          Legal
        </p>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-4">
          {c.title}
        </h1>
        <p className="text-white/30 text-sm mb-16">{c.updated}</p>

        <div className="space-y-12">
          {c.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-white font-bold text-lg mb-3">
                {section.heading}
              </h2>
              <p className="text-white/60 leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}

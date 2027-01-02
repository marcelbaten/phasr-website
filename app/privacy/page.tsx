"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/lib/i18n/LanguageContext";

type Section = { heading: string; body: string[]; list?: string[] };
type Policy = { title: string; updated: string; sections: Section[] };

const content: Record<"en" | "nl", Policy> = {
  en: {
    title: "Privacy Policy",
    updated: "Last updated: January 2, 2027",
    sections: [
      {
        heading: "In short",
        body: [
          "The Phasr app has no account, no ads and no tracking. We do not run a server that receives your training data, and we cannot see your plan, your workouts or your health data.",
        ],
        list: [
          "Your health data from Apple Health is not sent to us and is not part of the iCloud sync.",
          "Your plan and progress sync through your own iCloud, if you use iCloud.",
          "If you connect Garmin, your planned workouts go from your device to your Garmin account.",
        ],
      },
      {
        heading: "Who we are",
        body: [
          "Phasr is a training app for runners, triathletes, cyclists and Hyrox athletes. Phasr is made by Baschi, based in the Netherlands. Baschi is responsible for the processing of personal data described here. This policy covers the Phasr app and the website gophasr.com. Questions? Email us at support@gophasr.com.",
        ],
      },
      {
        heading: "Apple Health",
        body: [
          "If you give permission, Phasr reads data from Apple Health. You choose which types to share, and you can change this at any time in the Health app or the Settings app. Phasr only reads and never writes to Apple Health.",
          "Phasr can ask for: workouts, distance, speed, power, FTP, active energy, heart rate, resting heart rate, heart rate variability (HRV), VO2max, weight, BMI, sleep, steps and flights climbed.",
          "We use this data to link completed workouts to your plan, calculate your training load, estimate your threshold pace and show your health trends. This happens on your device. We never use health data for advertising and never sell or share it.",
          "Workouts, measurements, VO2max and weight from Apple Health are stored on your device and are not included in Phasr's iCloud sync. If you use iCloud Backup or back up your device to a computer, that backup may contain the data Phasr stores on your device. Apple's terms and settings apply to those backups.",
        ],
      },
      {
        heading: "Your plan and iCloud",
        body: [
          "If you are signed in to iCloud, Phasr syncs your plan between your devices through the private iCloud database that belongs to your Apple Account. Apple stores this data for you. We have no access to it. Without iCloud, the data stays on your device. This data consists of:",
        ],
        list: [
          "Your profile: name, sport, level, available days, and your threshold pace or FTP, including a pace that Phasr estimated and you accepted.",
          "Your goal, your training plan and which workouts you completed or missed.",
          "What you enter yourself about a workout, such as duration, distance, effort and how it felt.",
          "Suggestions for your plan and what you did with them.",
          "Technical references, such as the ID of a workout sent to Garmin or of an activity you removed or unlinked in Phasr.",
        ],
      },
      {
        heading: "Garmin Connect",
        body: [
          "Connecting Garmin is optional. You sign in on Garmin's own page inside the app. Phasr does not read or store your password. Your sign-in session and your Garmin display name are stored on your device.",
          "When you sync, your device sends your planned workouts to your Garmin Connect account: name, date, steps, duration, distance and targets such as pace. Phasr does not send health data from Apple Health to Garmin and does not retrieve health data or activities from Garmin. Completed Garmin workouts only reach Phasr through Apple Health, if you turn that on in Garmin Connect.",
          "Phasr uses your Garmin connection only to send your planned workouts to your account, keep them up to date and remove them. We do not sell data from your Garmin account and do not share it with third parties. If you use iCloud, the ID of a workout sent to Garmin syncs with your plan through your own iCloud, which Apple stores for you.",
          "No AI systems process your Garmin data, and we do not use it to train, evaluate or improve AI models.",
          "You can see and change your planned workouts in Phasr and in Garmin Connect. You can remove the workouts Phasr sent, and withdraw your consent by disconnecting Garmin, at any time in the app. Disconnecting deletes your Garmin session and display name from your device. Garmin's own privacy policy applies to what is stored in your Garmin account, and you can export or delete that data at Garmin.",
        ],
      },
      {
        heading: "Notifications, crash reports and TestFlight",
        body: [
          "Reminders are created on your device and do not pass through a server of ours.",
          "The app contains no analytics or advertising software from other companies. If you chose in your device settings to share analytics with app developers, Apple may send us crash reports and usage statistics that do not identify you. If you test Phasr through TestFlight, Apple shares your feedback with us, including any screenshots and contact details you send along.",
        ],
      },
      {
        heading: "This website",
        body: [
          "Our website is hosted by Vercel. To deliver the site and keep it secure, Vercel processes technical data such as your IP address and browser type. The legal basis is our legitimate interest in a working and secure website (Article 6(1)(f) GDPR).",
          "If you accept, we also measure visits to this website with Vercel Web Analytics: which page is viewed, the website you came from, the time, your country, region and city, and your device type, operating system and browser. This uses no cookies, and Vercel discards the code it uses to recognise a visit after 24 hours. The legal basis is your consent (Article 6(1)(a) GDPR). You can withdraw it at any time with \"Analytics preference\" at the bottom of every page. Vercel is an American company, so data may be processed in the United States. Our cookie policy explains what is stored in your browser.",
          "Did you sign up earlier for the AI Coach waitlist? Then we have your email address, only to let you know when that feature becomes available. The legal basis is your consent (Article 6(1)(a) GDPR). We keep your address until we have notified you or until you ask us to delete it. Sign-ups were delivered to us by Resend, which mainly processes data in the United States under the European Commission's standard contractual clauses.",
        ],
      },
      {
        heading: "When you email us",
        body: [
          "If you email us, we use your address and message to help you. The legal basis is our legitimate interest in answering your question (Article 6(1)(f) GDPR). We delete the conversation when it is no longer needed, or earlier if you ask.",
        ],
      },
      {
        heading: "Deleting your data",
        body: ["You control the data in the app:"],
        list: [
          "On your device: disconnect Garmin in Phasr first, then delete the app.",
          "In iCloud: open Settings, tap your name, then iCloud and the storage overview, and delete the data for Phasr.",
          "At Garmin: choose \"Remove all Phasr workouts\" in Phasr before you disconnect, or delete them in Garmin Connect.",
          "Waitlist or email: send a message to support@gophasr.com.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "Under the GDPR you have the right to access, correct or delete your personal data, to restrict or object to processing, to receive your data, and to withdraw consent at any time. Email us at support@gophasr.com and we will respond within one month. We cannot look up or delete the data in your app or iCloud for you, because we have no access to it.",
          "If you believe we are not handling your data properly, you can file a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens) at autoriteitpersoonsgegevens.nl.",
        ],
      },
      {
        heading: "Changes",
        body: [
          "If the way Phasr handles data changes, we update this policy and the date at the top. We announce important changes in the app or on this website.",
        ],
      },
    ],
  },
  nl: {
    title: "Privacybeleid",
    updated: "Laatste update: 2 januari 2027",
    sections: [
      {
        heading: "In het kort",
        body: [
          "De Phasr-app heeft geen account, geen advertenties en geen tracking. We hebben geen server die je trainingsgegevens ontvangt en we kunnen je plan, je trainingen en je gezondheidsgegevens niet zien.",
        ],
        list: [
          "Je gezondheidsgegevens uit Apple Health worden niet naar ons gestuurd en horen niet bij de iCloud-synchronisatie.",
          "Je plan en voortgang synchroniseren via je eigen iCloud, als je iCloud gebruikt.",
          "Koppel je Garmin, dan gaan je geplande trainingen van je toestel naar je Garmin-account.",
        ],
      },
      {
        heading: "Wie wij zijn",
        body: [
          "Phasr is een trainingsapp voor hardlopers, triatleten, fietsers en Hyrox-atleten. Phasr is gemaakt door Baschi, gevestigd in Nederland. Baschi is verantwoordelijk voor de verwerking van persoonsgegevens die hier wordt beschreven. Dit beleid geldt voor de Phasr-app en de website gophasr.com. Vragen? Mail naar support@gophasr.com.",
        ],
      },
      {
        heading: "Apple Health",
        body: [
          "Als je toestemming geeft, leest Phasr gegevens uit Apple Health. Je kiest zelf welke soorten je deelt en kunt dat altijd aanpassen in de Gezondheid-app of bij Instellingen. Phasr leest alleen en schrijft nooit iets naar Apple Health.",
          "Phasr kan vragen om: workouts, afstand, snelheid, vermogen, FTP, actieve energie, hartslag, rusthartslag, hartslagvariabiliteit (HRV), VO2max, gewicht, BMI, slaap, stappen en trappen.",
          "We gebruiken deze gegevens om voltooide workouts aan je plan te koppelen, je trainingsbelasting te berekenen, je drempeltempo te schatten en je gezondheidstrends te tonen. Dat gebeurt op je toestel. We gebruiken gezondheidsgegevens nooit voor advertenties en verkopen of delen ze niet.",
          "Workouts, metingen, VO2max en gewicht uit Apple Health worden op je toestel bewaard en horen niet bij de iCloud-synchronisatie van Phasr. Gebruik je iCloud-reservekopie of maak je een reservekopie op een computer, dan kunnen de gegevens die Phasr op je toestel bewaart daarin zitten. Voor die reservekopieën gelden de voorwaarden en instellingen van Apple.",
        ],
      },
      {
        heading: "Je plan en iCloud",
        body: [
          "Ben je ingelogd bij iCloud, dan synchroniseert Phasr je plan tussen je apparaten via de privédatabase in iCloud die bij jouw Apple Account hoort. Apple bewaart deze gegevens voor jou. Wij kunnen er niet bij. Zonder iCloud blijven de gegevens op je toestel. Het gaat om:",
        ],
        list: [
          "Je profiel: naam, sport, niveau, beschikbare dagen en je drempeltempo of FTP, ook als Phasr dat tempo heeft geschat en jij het hebt overgenomen.",
          "Je doel, je trainingsplan en welke trainingen je hebt gedaan of gemist.",
          "Wat je zelf invult bij een training, zoals duur, afstand, inspanning en hoe het ging.",
          "Voorstellen voor je plan en wat je daarmee hebt gedaan.",
          "Technische verwijzingen, zoals het nummer van een training die naar Garmin is gestuurd of van een activiteit die je in Phasr hebt verwijderd of ontkoppeld.",
        ],
      },
      {
        heading: "Garmin Connect",
        body: [
          "Garmin koppelen is optioneel. Je logt in op de eigen pagina van Garmin, binnen de app. Phasr leest en bewaart je wachtwoord niet. Je inlogsessie en je Garmin-weergavenaam worden op je toestel bewaard.",
          "Als je synchroniseert, stuurt je toestel je geplande trainingen naar je Garmin Connect-account: naam, datum, stappen, duur, afstand en doelen zoals tempo. Phasr stuurt geen gezondheidsgegevens uit Apple Health naar Garmin en haalt geen gezondheidsgegevens of activiteiten op bij Garmin. Voltooide Garmin-workouts komen alleen via Apple Health in Phasr, als je dat in Garmin Connect aanzet.",
          "Phasr gebruikt je Garmin-koppeling alleen om je geplande trainingen naar je account te sturen, bij te werken en te verwijderen. We verkopen geen gegevens uit je Garmin-account en delen ze niet met derden. Gebruik je iCloud, dan gaat het nummer van een training die naar Garmin is gestuurd met je plan mee via je eigen iCloud, dat Apple voor je bewaart.",
          "Er verwerken geen AI-systemen je Garmin-gegevens, en we gebruiken ze niet om AI-modellen te trainen, te testen of te verbeteren.",
          "Je kunt je geplande trainingen bekijken en aanpassen in Phasr en in Garmin Connect. In de app kun je altijd de trainingen verwijderen die Phasr heeft gestuurd, en je toestemming intrekken door Garmin te ontkoppelen. Dan worden je Garmin-sessie en weergavenaam van je toestel verwijderd. Voor wat er in je Garmin-account staat, geldt het privacybeleid van Garmin. Die gegevens kun je bij Garmin exporteren of verwijderen.",
        ],
      },
      {
        heading: "Meldingen, crashrapporten en TestFlight",
        body: [
          "Herinneringen worden op je toestel gemaakt en gaan niet via een server van ons.",
          "In de app zit geen analyse- of advertentiesoftware van andere bedrijven. Heb je in de instellingen van je toestel gekozen om analyses te delen met app-ontwikkelaars, dan kan Apple ons crashrapporten en gebruiksstatistieken sturen die niet naar jou te herleiden zijn. Test je Phasr via TestFlight, dan deelt Apple je feedback met ons, ook de schermafbeeldingen en contactgegevens die je meestuurt.",
        ],
      },
      {
        heading: "Deze website",
        body: [
          "Onze website wordt gehost door Vercel. Om de site te tonen en te beveiligen, verwerkt Vercel technische gegevens zoals je IP-adres en browsertype. De grondslag is ons gerechtvaardigd belang bij een werkende en veilige website (artikel 6, lid 1, sub f AVG).",
          "Als je akkoord gaat, meten we ook het bezoek aan deze website met Vercel Web Analytics: welke pagina wordt bekeken, de website waar je vandaan komt, het tijdstip, je land, regio en stad, en je type apparaat, besturingssysteem en browser. Dat gebeurt zonder cookies, en Vercel gooit de code waarmee het een bezoek herkent na 24 uur weg. De grondslag is je toestemming (artikel 6, lid 1, sub a AVG). Je kunt die altijd intrekken via \"Voorkeur voor statistieken\" onderaan elke pagina. Vercel is een Amerikaans bedrijf, dus gegevens kunnen in de Verenigde Staten worden verwerkt. In ons cookiebeleid lees je wat er in je browser wordt bewaard.",
          "Heb je je eerder aangemeld voor de wachtlijst van de AI Coach? Dan hebben we je e-mailadres, alleen om je te laten weten wanneer die functie beschikbaar is. De grondslag is je toestemming (artikel 6, lid 1, sub a AVG). We bewaren je adres totdat we je hebben geïnformeerd of totdat je vraagt om het te verwijderen. Aanmeldingen kwamen bij ons binnen via Resend, dat gegevens vooral in de Verenigde Staten verwerkt op basis van de modelcontractbepalingen van de Europese Commissie.",
        ],
      },
      {
        heading: "Als je ons mailt",
        body: [
          "Mail je ons, dan gebruiken we je adres en bericht om je te helpen. De grondslag is ons gerechtvaardigd belang om je vraag te beantwoorden (artikel 6, lid 1, sub f AVG). We verwijderen het gesprek als het niet meer nodig is, of eerder als je daarom vraagt.",
        ],
      },
      {
        heading: "Je gegevens verwijderen",
        body: ["Je beheert de gegevens in de app zelf:"],
        list: [
          "Op je toestel: ontkoppel eerst Garmin in Phasr en verwijder daarna de app.",
          "In iCloud: open Instellingen, tik op je naam, dan op iCloud en het opslagoverzicht, en verwijder de gegevens van Phasr.",
          "Bij Garmin: kies in Phasr \"Verwijder alle Phasr-workouts\" voordat je ontkoppelt, of verwijder ze in Garmin Connect.",
          "Wachtlijst of e-mail: stuur een bericht naar support@gophasr.com.",
        ],
      },
      {
        heading: "Jouw rechten",
        body: [
          "Op grond van de AVG heb je recht op inzage, correctie en verwijdering van je persoonsgegevens, op beperking van of bezwaar tegen de verwerking, en op overdracht van je gegevens. Toestemming kun je altijd intrekken. Mail naar support@gophasr.com, dan reageren we binnen een maand. De gegevens in je app of iCloud kunnen we niet voor je opzoeken of verwijderen, omdat we er niet bij kunnen.",
          "Vind je dat we niet goed met je gegevens omgaan, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens via autoriteitpersoonsgegevens.nl.",
        ],
      },
      {
        heading: "Wijzigingen",
        body: [
          "Verandert de manier waarop Phasr met gegevens omgaat, dan passen we dit beleid en de datum bovenaan aan. Belangrijke wijzigingen melden we in de app of op deze website.",
        ],
      },
    ],
  },
};

export default function PrivacyPage() {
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
              <div className="space-y-4 text-white/60 leading-relaxed">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.list && (
                  <ul className="list-disc pl-5 space-y-2">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}

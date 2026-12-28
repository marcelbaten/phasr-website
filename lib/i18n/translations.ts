export type Locale = "en" | "nl";

export const translations = {
  en: {
    nav: {
      features: "Features",
      disciplines: "Disciplines",
      pricing: "Pricing",
      faq: "FAQ",
      download: "Download free",
    },
    hero: {
      badge: "Now available in the App Store",
      headline1: "Train smarter.",
      headline2: "Race faster.",
      subline:
        "Training plans that fit your week and adapt to how it actually goes. For runners, triathletes, cyclists and Hyrox athletes. Works with Garmin and Apple Health.",
      appStoreLabel: "Download on the",
      appStoreName: "App Store",
      viewFeatures: "View all features →",
      socialProof: "athletes already active",
      syncedLabel: "Synced ✓",
      connectedLabel: "Connected ✓",
    },
    socialProof: {
      partnerLabel: "Works seamlessly with",
      testimonials: [
        {
          name: "Thomas V.",
          sport: "Triathlete",
          quote:
            "Finally an app that actually uses my Garmin data to adjust my training plan.",
        },
        {
          name: "Sara M.",
          sport: "Runner",
          quote:
            "PR at the half marathon in 8 weeks. The plan was perfectly tailored to my schedule.",
        },
        {
          name: "Joris K.",
          sport: "Hyrox athlete",
          quote:
            "The Hyrox plans are super specific. No app does this as well as Phasr.",
        },
      ],
    },
    features: {
      eyebrow: "Why Phasr?",
      heading1: "Everything you need",
      heading2: "in one app",
      subline:
        "No separate trackers, no spreadsheets. Phasr combines planning, data and coaching in one place.",
      items: [
        {
          title: "Fits your week",
          subtitle: "Your days · Your number of workouts",
          description:
            "Choose how many workouts you want per week, which days you can train and for how long. Phasr spreads them out with rest in between, keeps your key sessions and tells you honestly what fewer workouts mean for your goal.",
        },
        {
          title: "Adapts with you",
          subtitle: "Suggestions · You decide",
          description:
            "Busy week and a few workouts skipped? Shift your plan by a week with one tap. Three strong weeks? Phasr suggests more volume. Nothing changes until you say so.",
        },
        {
          title: "With or without a race",
          subtitle: "Race plan · Stay fit · Keep improving",
          description:
            "Enter your race date and Phasr plans build weeks, recovery weeks and a taper towards it. No race? Choose an ongoing plan that keeps you fit or grows step by step, based on what you actually did.",
        },
        {
          title: "Training load explained",
          subtitle: "Form · Fatigue · Fitness",
          description:
            "See your form (TSB), fatigue (ATL) and fitness (CTL) over the last 30 days, next to HRV, resting heart rate and VO2max. With a plain explanation of what each number means for you.",
        },
        {
          title: "Garmin and Apple Health",
          subtitle: "Plan to your watch · Workouts back",
          description:
            "Send the coming week to your Garmin with one tap. Completed workouts come in through Apple Health and link to your plan. If Garmin Connect and Strava both save the same run, Phasr shows it once.",
        },
        {
          title: "iPhone and iPad",
          subtitle: "Synced through your own iCloud",
          description:
            "Check off a workout on your iPhone and your iPad knows. Your plan syncs through your own iCloud, while your Apple Health data stays out of that sync. No account needed, no tracking.",
        },
      ],
    },
    screens: {
      eyebrow: "In the app",
      heading1: "Your plan,",
      heading2: "clear at a glance",
      items: [
        {
          id: "plan",
          title: "Every week in view",
          text: "Phase, workouts, time and distance per week, all the way to race day.",
        },
        {
          id: "workout",
          title: "Know what to do",
          text: "Goal, heart rate zone and target pace for every workout, with notes from the coach.",
        },
        {
          id: "suggestions",
          title: "A plan that moves along",
          text: "Phasr suggests a change when it makes sense. You apply or dismiss it.",
        },
        {
          id: "load",
          title: "Understand your form",
          text: "Your training load over 30 days, explained in plain language.",
        },
      ],
      ipadTitle: "More room on iPad",
      ipadText:
        "Your plan and the workout you pick, side by side. Phasr also uses the large inner screen of iPhone Duo.",
      note: "Screenshots show sample data.",
    },
    disciplines: {
      eyebrow: "Disciplines",
      heading1: "Your sport,",
      heading2: "your plan",
      subline: "Phasr is built for endurance sports and Hyrox, not a generic fitness app.",
      startWith: "Start with",
      items: [
        {
          id: "running",
          label: "Running",
          emoji: "🏃",
          headline: "From 5K to ultra",
          description:
            "A plan based on your level, distance, race date and target time. Don't know your threshold pace? Phasr estimates it from your runs in Apple Health or a recent result.",
          features: [
            "Plans for 5K, 10K, half marathon, marathon and ultra",
            "Heart rate zone and target pace for your workouts",
            "Recovery weeks and a taper before your race",
            "Workouts to your Garmin with one tap",
          ],
        },
        {
          id: "triathlon",
          label: "Triathlon",
          emoji: "🏊",
          headline: "Sprint to full distance",
          description:
            "Three disciplines, one plan. Phasr spreads swimming, cycling and running over your week, on the days you can do each sport.",
          features: [
            "Sprint, Quarter, Olympic, 70.3 and full distance",
            "Set which sport you can do on which day",
            "Brick workouts: straight from the bike into a run",
            "Two workouts on one day fit within the time you have",
          ],
        },
        {
          id: "cycling",
          label: "Cycling",
          emoji: "🚴",
          headline: "From 50 km to Gran Fondo",
          description:
            "Build towards your ride with long endurance rides and focused intervals. Know your FTP? Add it to your profile.",
          features: [
            "Plans for 50 km, 100 km and Gran Fondo",
            "FTP intervals and long rides",
            "Recovery weeks and a taper before your event",
            "Workouts to your Garmin with one tap",
          ],
        },
        {
          id: "hyrox",
          label: "Hyrox",
          emoji: "⚡",
          headline: "Built for Hyrox",
          description:
            "Strength, conditioning and running in one plan, with workouts built around the Hyrox stations and the 1 km runs in between.",
          features: [
            "Conditioning with SkiErg, sled, wall balls and burpees",
            "Strength for sled, farmers carry and lunges",
            "Race simulations from intermediate level",
            "Recovery weeks and a taper before race day",
          ],
        },
      ],
    },
    pricing: {
      eyebrow: "Pricing",
      heading1: "Start free,",
      heading2: "upgrade when you want",
      subline:
        "The core of Phasr is free. AI Coach is coming soon for serious athletes.",
      freeLabel: "Free",
      freeNote: "Free forever",
      downloadBtn: "Download now",
      aiLabel: "AI Coach",
      aiNote: "Early access discount for waitlist",
      comingSoon: "Coming soon",
      joinWaitlist: "Join the waitlist",
      freeFeatures: [
        "Unlimited training plan generation",
        "Running, Triathlon & Hyrox",
        "Garmin Connect sync",
        "Apple Health integration",
        "Weekly planning & calendar",
        "Health dashboard (HRV, VO2max, training load)",
      ],
      proFeatures: [
        "Everything in Free",
        "AI Coach: real-time plan adjustments",
        "Voice coaching during workouts",
        "Advanced HRV & recovery analysis",
        "Unlimited race goals simultaneously",
        "Priority support",
      ],
    },
    aiCoach: {
      badge: "Coming soon",
      heading1: "Meet",
      heading2: "AI Coach",
      subline:
        "Imagine a coach that tracks your HRV, adjusts your training when you're tired, and motivates you with real-time feedback. That's AI Coach.",
      features: [
        { icon: "🧠", text: "Adaptive plan based on your data" },
        { icon: "🎙️", text: "Voice coaching during your workout" },
        { icon: "📊", text: "Advanced recovery & HRV analysis" },
      ],
      placeholder: "your@email.com",
      joinBtn: "Join the waitlist",
      loadingBtn: "Just a moment...",
      successTitle: "You're on the list!",
      successText:
        "We'll send you an email as soon as AI Coach is available, including an early-access discount.",
      gdprNote: "No spam. Unsubscribe anytime. GDPR compliant.",
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Frequently asked questions",
      contactText: "Other question?",
      items: [
        {
          q: "Is Phasr free?",
          a: "Yes, Phasr is currently free, without ads. You get training plans, plan suggestions, training load, Garmin and Apple Health. We may add a paid version later.",
        },
        {
          q: "How does Garmin work with Phasr?",
          a: "Sign in to Garmin Connect once in Phasr. With one tap, Phasr puts the coming week in your Garmin calendar, and from there it goes to your watch. To bring completed workouts back, turn on Apple Health in the Garmin Connect app. Phasr then reads them from Apple Health.",
        },
        {
          q: "Does Phasr work without a Garmin watch?",
          a: "Yes. Workouts you record with an Apple Watch or another app that saves to Apple Health also appear in Phasr. You can also check off workouts yourself.",
        },
        {
          q: "I use Garmin and Strava. Do I see everything twice?",
          a: "No. If both save the same workout to Apple Health, Phasr shows it once and keeps the most complete version. Your training load counts it once too.",
        },
        {
          q: "Do I need a race to train with Phasr?",
          a: "No. Choose Stay fit to keep your training load steady, or Keep improving to grow step by step. For a race plan, Phasr needs at least 6 weeks of preparation.",
        },
        {
          q: "What if I miss a workout?",
          a: "No problem. A workout you didn't do simply turns grey. If you miss a few in a row, Phasr suggests shifting your plan by a week. You can also move a workout yourself or lower the number of workouts per week.",
        },
        {
          q: "Can I follow multiple training plans at the same time?",
          a: "No, Phasr supports one active plan at a time. A triathlon plan already combines swimming, cycling and running in one schedule.",
        },
        {
          q: "Which iPhone and iPad does Phasr support?",
          a: "Phasr requires iOS 26.2 or iPadOS 26.2 or later. On iPhone, that means iPhone 11 or newer, or iPhone SE (2nd generation) or newer. Phasr makes use of the larger screens of iPad and iPhone Duo.",
        },
        {
          q: "What happens to my data?",
          a: "Your plan and progress sync through your own iCloud, which we can't access. Phasr reads your Apple Health data on your device and does not send it to us or sync it through iCloud. There is no tracking in the app. Read more in our privacy policy.",
        },
        {
          q: "How does Phasr differ from apps like TrainingPeaks or Garmin Coach?",
          a: "Phasr is made for recreational but serious athletes without a personal coach. You get a plan that fits the days you have, for running, triathlon, cycling or Hyrox. Numbers like form, fatigue and fitness come with a plain explanation, so you know what to do with them.",
        },
      ],
    },
    footer: {
      tagline: "Built by athletes, for athletes.",
      appStoreLabel: "Download on the",
      appStoreName: "App Store",
      sections: {
        app: "App",
        company: "Company",
        legal: "Legal",
      },
      companyLinks: [
        { href: "/about", label: "About us" },
        { href: "mailto:support@gophasr.com", label: "Contact" },
      ],
      legalLinks: [
        { href: "/privacy", label: "Privacy policy" },
        { href: "/terms", label: "Terms of service" },
        { href: "/cookies", label: "Cookie policy" },
      ],
      rights: "All rights reserved.",
    },
    cookieBanner: {
      title: "May we count your visit?",
      text: "With your permission, we measure which pages are viewed. No cookies and no ads, and we can't see who you are.",
      more: "Read more",
      settings: "Analytics preference",
      accept: "Accept",
      decline: "Decline",
    },
  },

  nl: {
    nav: {
      features: "Features",
      disciplines: "Disciplines",
      pricing: "Pricing",
      faq: "FAQ",
      download: "Download gratis",
    },
    hero: {
      badge: "Nu beschikbaar in de App Store",
      headline1: "Train smarter.",
      headline2: "Race faster.",
      subline:
        "Trainingsplannen die in je week passen en meebewegen met hoe die echt verloopt. Voor hardlopers, triatleten, fietsers en Hyrox-atleten. Werkt met Garmin en Apple Health.",
      appStoreLabel: "Download in de",
      appStoreName: "App Store",
      viewFeatures: "Bekijk alle features →",
      socialProof: "atleten al actief",
      syncedLabel: "Gesynchroniseerd ✓",
      connectedLabel: "Verbonden ✓",
    },
    socialProof: {
      partnerLabel: "Werkt naadloos samen met",
      testimonials: [
        {
          name: "Thomas V.",
          sport: "Triatleet",
          quote:
            "Eindelijk een app die mijn Garmin-data écht gebruikt om mijn trainingsplan aan te passen.",
        },
        {
          name: "Sara M.",
          sport: "Hardloopster",
          quote:
            "In 8 weken naar mijn PR op de halve marathon. Het plan was perfect afgestemd op mijn schema.",
        },
        {
          name: "Joris K.",
          sport: "Hyrox-atleet",
          quote:
            "De Hyrox-plannen zijn super specifiek. Geen app doet dit zo goed als Phasr.",
        },
      ],
    },
    features: {
      eyebrow: "Waarom Phasr?",
      heading1: "Alles wat je nodig hebt",
      heading2: "in één app",
      subline:
        "Geen losse trackers, geen spreadsheets. Phasr combineert planning, data en coaching op één plek.",
      items: [
        {
          title: "Past in je week",
          subtitle: "Jouw dagen · Jouw aantal trainingen",
          description:
            "Kies hoeveel trainingen je per week wilt doen, op welke dagen je kunt en hoelang. Phasr verdeelt ze met rust ertussen, houdt je belangrijkste trainingen erin en zegt eerlijk wat minder trainen betekent voor je doel.",
        },
        {
          title: "Beweegt met je mee",
          subtitle: "Voorstellen · Jij beslist",
          description:
            "Drukke week en een paar trainingen overgeslagen? Schuif je plan met één tik een week op. Drie sterke weken? Phasr stelt meer volume voor. Er verandert niets zonder jouw akkoord.",
        },
        {
          title: "Met of zonder race",
          subtitle: "Raceplan · Fit blijven · Beter worden",
          description:
            "Geef je racedatum op en Phasr plant opbouwweken, herstelweken en een taper ernaartoe. Geen race? Kies een doorlopend plan dat je fit houdt of stap voor stap groeit, op basis van wat je echt hebt gedaan.",
        },
        {
          title: "Trainingsbelasting uitgelegd",
          subtitle: "Vorm · Vermoeidheid · Fitheid",
          description:
            "Bekijk je vorm (TSB), vermoeidheid (ATL) en fitheid (CTL) over de afgelopen 30 dagen, naast HRV, rusthartslag en VO2max. Met een duidelijke uitleg van wat elk getal voor jou betekent.",
        },
        {
          title: "Garmin en Apple Health",
          subtitle: "Plan naar je horloge · Workouts terug",
          description:
            "Stuur de komende week met één tik naar je Garmin. Voltooide workouts komen binnen via Apple Health en worden aan je plan gekoppeld. Slaan Garmin Connect en Strava dezelfde run op, dan toont Phasr hem één keer.",
        },
        {
          title: "iPhone en iPad",
          subtitle: "Gesynchroniseerd via je eigen iCloud",
          description:
            "Vink een training af op je iPhone en je iPad weet het ook. Je plan synchroniseert via je eigen iCloud, je gegevens uit Apple Health blijven buiten die synchronisatie. Geen account nodig, geen tracking.",
        },
      ],
    },
    screens: {
      eyebrow: "In de app",
      heading1: "Je plan,",
      heading2: "in één oogopslag",
      items: [
        {
          id: "plan",
          title: "Elke week in beeld",
          text: "Fase, trainingen, tijd en afstand per week, tot en met je racedag.",
        },
        {
          id: "workout",
          title: "Weet wat je moet doen",
          text: "Doel, hartslagzone en doeltempo bij elke training, met uitleg van de coach.",
        },
        {
          id: "suggestions",
          title: "Een plan dat meebeweegt",
          text: "Phasr doet een voorstel als dat zinvol is. Jij past het toe of negeert het.",
        },
        {
          id: "load",
          title: "Begrijp je vorm",
          text: "Je trainingsbelasting over 30 dagen, in gewone taal uitgelegd.",
        },
      ],
      ipadTitle: "Meer ruimte op iPad",
      ipadText:
        "Je plan en de gekozen training naast elkaar. Phasr gebruikt ook het grote binnenscherm van iPhone Duo.",
      note: "De schermafbeeldingen tonen voorbeeldgegevens.",
    },
    disciplines: {
      eyebrow: "Disciplines",
      heading1: "Jouw sport,",
      heading2: "jouw plan",
      subline: "Phasr is gebouwd voor duursport en Hyrox, geen generieke fitnessapp.",
      startWith: "Start met",
      items: [
        {
          id: "running",
          label: "Hardlopen",
          emoji: "🏃",
          headline: "Van 5K tot ultra",
          description:
            "Een plan op basis van je niveau, afstand, racedatum en doeltijd. Ken je je drempeltempo niet? Phasr schat het op basis van je runs in Apple Health of een recente uitslag.",
          features: [
            "Plannen voor 5K, 10K, halve marathon, marathon en ultra",
            "Hartslagzone en doeltempo bij je trainingen",
            "Herstelweken en een taper voor je race",
            "Trainingen met één tik naar je Garmin",
          ],
        },
        {
          id: "triathlon",
          label: "Triathlon",
          emoji: "🏊",
          headline: "Van sprint tot hele afstand",
          description:
            "Drie disciplines, één plan. Phasr verdeelt zwemmen, fietsen en hardlopen over je week, op de dagen dat je die sport kunt doen.",
          features: [
            "Sprint, kwart, olympisch, 70.3 en hele afstand",
            "Stel per dag in welke sport je kunt doen",
            "Brick-trainingen: direct van de fiets de loop in",
            "Twee trainingen op één dag passen binnen je beschikbare tijd",
          ],
        },
        {
          id: "cycling",
          label: "Fietsen",
          emoji: "🚴",
          headline: "Van 50 km tot Gran Fondo",
          description:
            "Bouw op naar je tocht met lange duurritten en gerichte intervallen. Weet je je FTP? Vul die in bij je profiel.",
          features: [
            "Plannen voor 50 km, 100 km en Gran Fondo",
            "FTP-intervallen en lange ritten",
            "Herstelweken en een taper voor je tocht",
            "Trainingen met één tik naar je Garmin",
          ],
        },
        {
          id: "hyrox",
          label: "Hyrox",
          emoji: "⚡",
          headline: "Gebouwd voor Hyrox",
          description:
            "Kracht, conditie en hardlopen in één plan, met trainingen rond de Hyrox-stations en de runs van 1 km ertussen.",
          features: [
            "Conditietraining met SkiErg, sled, wall balls en burpees",
            "Kracht voor sled, farmers carry en lunges",
            "Racesimulaties vanaf gemiddeld niveau",
            "Herstelweken en een taper voor je racedag",
          ],
        },
      ],
    },
    pricing: {
      eyebrow: "Pricing",
      heading1: "Begin gratis,",
      heading2: "upgrade wanneer je wilt",
      subline:
        "De core van Phasr is gratis. AI Coach is binnenkort beschikbaar voor serieuze atleten.",
      freeLabel: "Gratis",
      freeNote: "Voor altijd gratis",
      downloadBtn: "Download nu",
      aiLabel: "AI Coach",
      aiNote: "Early access korting voor wachtlijst",
      comingSoon: "Binnenkort",
      joinWaitlist: "Join de wachtlijst",
      freeFeatures: [
        "Onbeperkt trainingsplannen genereren",
        "Hardlopen, Triathlon & Hyrox",
        "Garmin Connect sync",
        "Apple Health integratie",
        "Weekplanning & kalender",
        "Gezondheids- en trainingsbelasting dashboard (HRV, VO2max, TSB)",
      ],
      proFeatures: [
        "Alles van Gratis",
        "AI Coach: real-time plan aanpassing",
        "Spraak-coaching tijdens workouts",
        "Geavanceerde HRV & herstelanalyse",
        "Onbeperkte race-doelen tegelijk",
        "Prioriteit support",
      ],
    },
    aiCoach: {
      badge: "Binnenkort beschikbaar",
      heading1: "Maak kennis met",
      heading2: "AI Coach",
      subline:
        "Stel je voor: een coach die jouw HRV bijhoudt, je training aanpast als je moe bent, en je motiveert met real-time feedback. Dat is AI Coach.",
      features: [
        { icon: "🧠", text: "Adaptief plan op basis van jouw data" },
        { icon: "🎙️", text: "Spraakcoaching tijdens je workout" },
        { icon: "📊", text: "Geavanceerde herstel- & HRV-analyse" },
      ],
      placeholder: "jouw@email.com",
      joinBtn: "Join de wachtlijst",
      loadingBtn: "Even wachten...",
      successTitle: "Je staat op de lijst!",
      successText:
        "We sturen je een e-mail zodra AI Coach beschikbaar is, inclusief een early-access korting.",
      gdprNote: "Geen spam. Uitschrijven kan altijd. GDPR-compliant.",
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Veelgestelde vragen",
      contactText: "Andere vraag?",
      items: [
        {
          q: "Is Phasr gratis?",
          a: "Ja, Phasr is op dit moment gratis en zonder advertenties. Je krijgt trainingsplannen, planvoorstellen, trainingsbelasting, Garmin en Apple Health. Later komt er misschien een betaalde versie bij.",
        },
        {
          q: "Hoe werkt Garmin met Phasr?",
          a: "Log in Phasr één keer in bij Garmin Connect. Met één tik zet Phasr de komende week in je Garmin-agenda, en van daaruit gaat die naar je horloge. Wil je voltooide workouts terugzien? Zet dan Apple Health aan in de Garmin Connect-app. Phasr leest ze daarna uit Apple Health.",
        },
        {
          q: "Werkt Phasr ook zonder Garmin-horloge?",
          a: "Ja. Workouts die je opneemt met een Apple Watch of een andere app die naar Apple Health schrijft, verschijnen ook in Phasr. Je kunt trainingen ook zelf afvinken.",
        },
        {
          q: "Ik gebruik Garmin en Strava. Zie ik dan alles dubbel?",
          a: "Nee. Slaan ze allebei dezelfde workout op in Apple Health, dan toont Phasr hem één keer en houdt de meest complete versie. Ook je trainingsbelasting telt hem één keer.",
        },
        {
          q: "Heb ik een race nodig om met Phasr te trainen?",
          a: "Nee. Kies Fit blijven om je trainingsbelasting gelijk te houden, of Beter worden om stap voor stap te groeien. Voor een raceplan heeft Phasr minimaal 6 weken voorbereiding nodig.",
        },
        {
          q: "Wat als ik een training mis?",
          a: "Geen probleem. Een training die je niet hebt gedaan, wordt gewoon grijs. Mis je er een paar achter elkaar, dan stelt Phasr voor om je plan een week op te schuiven. Je kunt een training ook zelf verplaatsen of minder trainingen per week kiezen.",
        },
        {
          q: "Kan ik meerdere trainingsplannen tegelijk volgen?",
          a: "Nee, Phasr ondersteunt één actief plan tegelijk. Een triathlonplan combineert zwemmen, fietsen en hardlopen al in één schema.",
        },
        {
          q: "Op welke iPhone en iPad werkt Phasr?",
          a: "Phasr vereist iOS 26.2 of iPadOS 26.2 of nieuwer. Voor iPhone betekent dat een iPhone 11 of nieuwer, of een iPhone SE (2e generatie) of nieuwer. Phasr benut ook de grotere schermen van iPad en iPhone Duo.",
        },
        {
          q: "Wat gebeurt er met mijn gegevens?",
          a: "Je plan en voortgang synchroniseren via je eigen iCloud, waar wij niet bij kunnen. Phasr leest je gegevens uit Apple Health op je toestel, stuurt ze niet naar ons en synchroniseert ze niet via iCloud. Er zit geen tracking in de app. Meer lees je in ons privacybeleid.",
        },
        {
          q: "Hoe verschilt Phasr van apps zoals TrainingPeaks of Garmin Coach?",
          a: "Phasr is gemaakt voor recreatieve maar serieuze sporters zonder eigen coach. Je krijgt een plan dat past bij de dagen die je hebt, voor hardlopen, triathlon, fietsen of Hyrox. Getallen als vorm, vermoeidheid en fitheid krijgen een duidelijke uitleg, zodat je weet wat je ermee kunt.",
        },
      ],
    },
    footer: {
      tagline: "Gebouwd door atleten, voor atleten.",
      appStoreLabel: "Download in de",
      appStoreName: "App Store",
      sections: {
        app: "App",
        company: "Bedrijf",
        legal: "Juridisch",
      },
      companyLinks: [
        { href: "/over", label: "Over ons" },
        { href: "mailto:support@gophasr.com", label: "Contact" },
      ],
      legalLinks: [
        { href: "/privacy", label: "Privacybeleid" },
        { href: "/terms", label: "Algemene voorwaarden" },
        { href: "/cookies", label: "Cookiebeleid" },
      ],
      rights: "Alle rechten voorbehouden.",
    },
    cookieBanner: {
      title: "Mogen we je bezoek meetellen?",
      text: "Met jouw toestemming meten we welke pagina's worden bekeken. Zonder cookies en advertenties, en we zien niet wie je bent.",
      more: "Lees meer",
      settings: "Voorkeur voor statistieken",
      accept: "Accepteren",
      decline: "Weigeren",
    },
  },
} as const;

export type Translations = typeof translations.en;

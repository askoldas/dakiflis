export type Locale = "no" | "en";

export type ServiceCategoryId =
  | "industrial-commercial"
  | "residential"
  | "specialist-feature"
  | "bathroom-renovations";

export interface ServiceItem {
  id: ServiceCategoryId;
  anchorId: string;
  title: string;
  summary: string;
  scope: string[];
  positioning: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

export interface FeatureTechnique {
  id: string;
  label: string;
  title: string;
  description: string;
  jointTolerance: string;
  substrateNote: string;
  application: string;
  patternType: "herringbone" | "mitered" | "mosaic" | "bookmatched";
}

export interface ProjectEntry {
  id: string;
  title: string;
  category: ServiceCategoryId;
  categoryLabel: string;
  location: string;
  format: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface ClientReferenceEntry {
  id: string;
  name: string;
  sector: string;
  logoId: "skande" | "fjord" | "atelier" | "eiendom";
}

export interface TestimonialEntry {
  id: string;
  quote: string;
  attribution: string;
  projectType: string;
}

export interface SiteDictionary {
  locale: Locale;
  htmlLang: string;
  metadata: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    ogLocale: string;
    canonical: string;
  };
  siteMeta: {
    brandName: string;
    country: string;
    returnToTopLabel: string;
    primaryNavLabel: string;
    mobileNavLabel: string;
    mobileSectionsLabel: string;
    menuLabel: string;
    closeLabel: string;
    drawerTagline: string;
    languageSwitcherLabel: string;
    heroHeadlineLine1: string;
    heroHeadlineLine2: string;
    heroSupporting: string;
    heroCta: string;
    heroSecondaryCta: string;
    heroImage: string;
    heroImageAlt: string;
    disciplinesAriaLabel: string;
    navigation: { label: string; href: string }[];
  };
  aboutContent: {
    headingLine1: string;
    headingLine2: string;
    leadStatement: string;
    paragraphs: string[];
    principles: { title: string; detail: string }[];
    image: string;
    imageAlt: string;
  };
  servicesContent: {
    headingLine1: string;
    headingLine2: string;
    intro: string;
    items: ServiceItem[];
    featureTablistLabel: string;
    specLabels: {
      tolerance: string;
      preparation: string;
      application: string;
    };
    featureTechniques: FeatureTechnique[];
  };
  clientsContent: {
    headingLine1: string;
    headingLine2: string;
    intro: string;
    filterAriaLabel: string;
    carouselAriaLabel: string;
    browseAriaLabel: string;
    prevProjectsLabel: string;
    nextProjectsLabel: string;
    trustedByHeading: string;
    feedbackHeading: string;
    prevFeedbackLabel: string;
    nextFeedbackLabel: string;
    filters: { id: "all" | ServiceCategoryId; label: string }[];
    projects: ProjectEntry[];
    clientReferences: ClientReferenceEntry[];
    testimonials: TestimonialEntry[];
  };
  contactContent: {
    headingLine1: string;
    headingLine2: string;
    intro: string;
    serviceAreaLabel: string;
    serviceAreaValue: string;
    emailLabel: string;
    emailValue: string;
    phoneLabel: string;
    phoneValue: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      projectTypeLabel: string;
      outlineLabel: string;
      outlinePlaceholder: string;
      submitLabel: string;
      submittingLabel: string;
      privacyNotice: string;
      errors: {
        nameRequired: string;
        contactRequired: string;
        emailInvalid: string;
        contactInvalid: string;
        outlineTooShort: string;
        submitFailed: string;
      };
      confirmationPrefix: string;
      confirmationMiddle: string;
      confirmationSuffix: string;
    };
  };
  footerContent: {
    statement: string;
    navAriaLabel: string;
    copyright: string;
    websiteByPrefix: string;
    backToTop: string;
  };
}

export const dictionaries: Record<Locale, SiteDictionary> = {
  no: {
    locale: "no",
    htmlLang: "nb",
    metadata: {
      title: "DAKIFLIS | Mer enn vanlig flislegging — Spesialist i Norge",
      description:
        "DAKIFLIS leverer profesjonelle flisløsninger og komplett baderomsrenovering i Oslo og Akershus. Industri og næring, bolig, spesial- og designflis og baderom.",
      ogTitle: "DAKIFLIS | Mer enn vanlig flislegging",
      ogDescription:
        "Profesjonelle flisløsninger. Førsteklasses håndverk. Fra store næringsprosjekter til krevende detaljer.",
      ogLocale: "nb_NO",
      canonical: "/",
    },
    siteMeta: {
      brandName: "DAKIFLIS",
      country: "Norge",
      returnToTopLabel: "DAKIFLIS — tilbake til toppen",
      primaryNavLabel: "Hovednavigasjon",
      mobileNavLabel: "Mobilnavigasjon",
      mobileSectionsLabel: "Seksjoner",
      menuLabel: "Meny",
      closeLabel: "Lukk",
      drawerTagline:
        "Spesialisert flislegging og baderomsrenovering i Oslo og Akershus.",
      languageSwitcherLabel: "Velg språk",
      heroHeadlineLine1: "Mer enn vanlig",
      heroHeadlineLine2: "flislegging.",
      heroSupporting:
        "Profesjonelle flisløsninger. Førsteklasses håndverk. Fra store næringsprosjekter til krevende detaljer.",
      heroCta: "Diskuter et prosjekt",
      heroSecondaryCta: "Se tjenester",
      heroImage: "/images/hero-tiling.jpg",
      heroImageAlt:
        "Minimalistisk nordisk hall med storformat mørke skifergulv og kalksteinsvegger i skarpt dagslys",
      disciplinesAriaLabel: "Tjenesteområder",
      navigation: [
        { label: "Om oss", href: "#about" },
        { label: "Tjenester", href: "#services" },
        { label: "Kunder", href: "#clients" },
        { label: "Kontakt", href: "#contact" },
      ],
    },
    aboutContent: {
      headingLine1: "Én spesialist,",
      headingLine2: "bygget for skala.",
      leadStatement:
        "Ledet av en erfaren norsk flislegger utføres hvert oppdrag med direkte oppfølging — i samarbeid med utvalgte fagkolleger når prosjektets omfang krever det.",
      paragraphs: [
        "God flislegging avgjøres lenge før den første flisen tas ut av esken. Underlagets planhet, fuktsikring, bevegelsesfuger og fugegeometri mellom rom avgjør om flaten holder seg strøken uten riss eller nivåavvik i tiår.",
        "Vi driver uten unødvendige mellomledd. Du samarbeider direkte med spesialisten som planlegger oppmerkingen, skjærer gjæringene og kontrollerer hver fuge — støttet av et fast nettverk av dyktige flisleggere og rørleggere ved større næringsprosjekter eller totalrenoveringer.",
      ],
      principles: [
        {
          title: "Direkte ansvar",
          detail:
            "Én ansvarlig fagperson følger opp oppmerking, materialkontroll og ferdigstillelse fra start til slutt.",
        },
        {
          title: "Fleksibel kapasitet",
          detail:
            "Presisjon fra én spesialist i private boliger, skalert med utvalgte kolleger for større næringsbygg.",
        },
        {
          title: "Teknisk forarbeid",
          detail:
            "Laseravrettet underlag, kalibrerte limsystemer og dokumentert våtromsmembran før synlig arbeid starter.",
        },
        {
          title: "Arkitektonisk samspill",
          detail:
            "Tett dialog med byggmestere, arkitekter og boligeiere for å tilpasse fugelinjer til dører, sluk og lys.",
        },
      ],
      image: "/images/about-craft.jpg",
      imageAlt:
        "Nærbilde av flislegger som justerer mørk skifer med tannsparkel og nivelleringskile",
    },
    servicesContent: {
      headingLine1: "Fire fagområder,",
      headingLine2: "én standard.",
      intro:
        "Fra slitesterke næringsgulv til millimeterpresise detaljer og komplette baderom – hvert oppdrag får den samme tekniske grundigheten.",
      featureTablistLabel: "Spesialteknikker for flislegging",
      specLabels: {
        tolerance: "Fugetoleranse",
        preparation: "Forarbeid",
        application: "Typisk bruk",
      },
      items: [
        {
          id: "industrial-commercial",
          anchorId: "service-commercial-heading",
          title: "Industri- og næringsflis",
          summary:
            "Pålitelig fagmessig utførelse for trafikkerte næringslokaler, butikker, hotellvestibyler og teknisk krevende miljøer.",
          scope: [
            "Næringsgulv og gangsoner",
            "Storformat rektifisert porcellanato",
            "Industrigulv med høy belastning",
            "Offentlige bygg og vestibyler",
          ],
          positioning:
            "Planlagt for stramme fremdriftsplaner, strenge krav til planhet og varig styrke under daglig belastning.",
          image: "/images/service-commercial.jpg",
          imageAlt:
            "Minimalistisk nordisk næringsbygg og gallerikorridor med storformat mørke steinfliser",
          imageWidth: 1200,
          imageHeight: 900,
        },
        {
          id: "residential",
          anchorId: "service-residential-heading",
          title: "Flislegging for bolig",
          summary:
            "Varig og presis flislegging av gulv og vegger i private hjem, kjøkken, entré og oppholdsrom – både i nybygg og rehabilitering.",
          scope: [
            "Sammenhengende stue- og kjøkkengulv",
            "Veggfliser og arkitektoniske sokler",
            "Nybygg og boligprosjekter",
            "Oppgradering og tilbygg i privatbolig",
          ],
          positioning:
            "Utført med rolig presisjon slik at fliser, sokkellister og overganger flukter sømløst med boligens arkitektur.",
          image: "/images/service-residential.jpg",
          imageAlt:
            "Moderne nordisk boligkjøkken og oppholdsrom med matte storformat steinfliser",
          imageWidth: 1200,
          imageHeight: 900,
        },
        {
          id: "specialist-feature",
          anchorId: "service-specialist-heading",
          title: "Spesial- og designflis",
          summary:
            "Detaljkrevende arkitektoniske løsninger som krever skreddersydd oppmerking, avansert kapping og presise materialoverganger.",
          scope: [
            "Fiskebensmønster, chevron og geometri",
            "45-graders gjærede hjørner og nisjer",
            "Mosaikk og buede flater",
            "Fondvegger og peisomramminger",
          ],
          positioning:
            "For prosjekter der selve flisarbeidet er rommets blikkfang og hver millimeter teller.",
          image: "/images/service-specialist.jpg",
          imageAlt:
            "Innfelt arkitektonisk fondvegg med fiskebensmosaikk og gjærede hjørner i mørk basalt",
          imageWidth: 960,
          imageHeight: 1280,
        },
        {
          id: "bathroom-renovations",
          anchorId: "service-bathroom-heading",
          title: "Baderomsrenovering",
          summary:
            "Fagmessig fornyelse av bad og våtrom — fra underlagsarbeid, avretting og membran til flislegging og presise avslutninger.",
          scope: [
            "Totalrenovering av bad og våtrom",
            "Godkjent membran og fallbygging",
            "Elastiske fuger og detaljavslutning",
            "Innebygde nisjer og designsluk",
          ],
          positioning:
            "Utført i ryddig samspill med rørlegger og elektriker, fra riving og fallbygging til tett membran, flissetting og ferdig fuge.",
          image: "/images/service-bathroom.jpg",
          imageAlt:
            "Minimalistisk nordisk våtromsbad med gulv-til-tak steinfliser, innfelt nisje og linjesluk",
          imageWidth: 1200,
          imageHeight: 900,
        },
      ],
      featureTechniques: [
        {
          id: "herringbone",
          label: "Fiskeben og chevron",
          title: "Aksesymmetri på tvers av vegger og gulv",
          description:
            "Senterlinjekalibrering sikrer balanserte, hele kutt mot yttervegger, nisjer og terskler med lik fugebredde over hele flaten.",
          jointTolerance: "2 mm kalibrert fuge",
          substrateNote: "Laseroppmålt referanseakse før liming",
          application: "Fondvegger, inngangspartier, dusjsoner",
          patternType: "herringbone",
        },
        {
          id: "mitered",
          label: "45° gjærede kanter",
          title: "Sømløse steinhjørner uten metallister",
          description:
            "Våtkappede og diamantslipte 45-graders gjæringer limt med fargetilpasset epoxy gir rene, monolittiske hjørner rundt nisjer, benker og vindussmyg.",
          jointTolerance: "1,0 – 1,5 mm epoxyfuget hjørne",
          substrateNote: "Avstivet hjørneforsterkning og full limdekning",
          application: "Dusjnisjer, vindussmyg, arkitektoniske sokler",
          patternType: "mitered",
        },
        {
          id: "mosaic",
          label: "Mosaikk og buer",
          title: "Skjulte brettskjøter og jevne radier",
          description:
            "Småformater og buede våtromsvegger tørrlegges og forskyves slik at overgangene mellom nettbrettene blir helt usynlige i sidelys.",
          jointTolerance: "1,0 – 2,0 mm jevnt rutenett",
          substrateNote: "Sparklet underlag tilpasset eksakt radius",
          application: "Buede dusjvegger, spabenker, kjøkkenvegger",
          patternType: "mosaic",
        },
        {
          id: "bookmatched",
          label: "Storformat på vegg",
          title: "Sammenhengende flater med færrest mulig brudd",
          description:
            "Overdimensjonerte porcellanato- og steinplater opptil 1200 × 2400 mm dobbeltlimes og nivelleres mekanisk for 100 % kontakt på høye vegger.",
          jointTolerance: "2 mm rektifisert fuge",
          substrateNote: "Full limdekning og vakuumløft ved montering",
          application: "Takhøye vestibyler, peisvegger, helflisede bad",
          patternType: "bookmatched",
        },
      ],
    },
    clientsContent: {
      headingLine1: "Utvalgte prosjekter",
      headingLine2: "og kunder.",
      intro:
        "Utvalgte flis- og renoveringsprosjekter innen næring, bolig og spesialarbeid — sammen med kundene og entreprenørene vi samarbeider med.",
      filterAriaLabel: "Filtrer prosjekter etter tjenesteområde",
      carouselAriaLabel: "Utvalgte prosjekter",
      browseAriaLabel: "Bla gjennom prosjekter",
      prevProjectsLabel: "Forrige prosjekter",
      nextProjectsLabel: "Neste prosjekter",
      trustedByHeading: "Anbefalt av",
      feedbackHeading: "Tilbakemeldinger",
      prevFeedbackLabel: "Forrige tilbakemelding",
      nextFeedbackLabel: "Neste tilbakemelding",
      filters: [
        { id: "all", label: "Alle fagområder" },
        { id: "industrial-commercial", label: "Industri og næring" },
        { id: "residential", label: "Bolig" },
        { id: "specialist-feature", label: "Spesial og design" },
        { id: "bathroom-renovations", label: "Baderomsrenovering" },
      ],
      projects: [
        {
          id: "proj-commercial-atrium",
          title: "Offentlig atrium og gallerigulv",
          category: "industrial-commercial",
          categoryLabel: "Industri og næring",
          location: "Oslo",
          format: "1200 × 1200 mm slipt porcellanato",
          summary:
            "Sammenhengende storformatgulv dimensjonert for høy gangtrafikk og rette siktlinjer langs høye glassfasader.",
          image: "/images/service-commercial.jpg",
          imageAlt:
            "Storformat monokromt næringsgulv med presise fugelinjer i perspektiv",
        },
        {
          id: "proj-specialist-alcove",
          title: "Gjæret basalt- og fiskebensnisje",
          category: "specialist-feature",
          categoryLabel: "Spesial- og designflis",
          location: "Frogner, Oslo",
          format: "Slipt basalt og finkeramikk",
          summary:
            "Innfelt arkitektonisk vegg med skreddersydd fiskebensmønster innrammet av 45-graders gjærede basaltplater.",
          image: "/images/service-specialist.jpg",
          imageAlt:
            "Gjæret mørk basaltomramming rundt fiskebenslagt fondvegg",
        },
        {
          id: "proj-residential-living",
          title: "Monolittisk kjøkken- og stuegulv",
          category: "residential",
          categoryLabel: "Flislegging for bolig",
          location: "Bærum, Akershus",
          format: "900 × 900 mm matt kalksteinsuttrykk",
          summary:
            "Sømløst boliggulv som løper uavbrutt gjennom kjøkken, gang og fluktede steinsokler.",
          image: "/images/service-residential.jpg",
          imageAlt:
            "Nordisk boligkjøkken og stue med sammenhengende matte steinfliser",
        },
        {
          id: "proj-bathroom-wetroom",
          title: "Våtromsbad i skifer med linjesluk",
          category: "bathroom-renovations",
          categoryLabel: "Baderomsrenovering",
          location: "Asker, Akershus",
          format: "600 × 1200 mm skifer og linjesluk",
          summary:
            "Komplett flis- og våtromsarbeid med fuktsikring, diagonalkuttet dusjfall, innfelte nisjer og fluktet sluktilpasning.",
          image: "/images/service-bathroom.jpg",
          imageAlt:
            "Monokromt våtromsbad i skifer med innfelt nisje og linjesluk",
        },
      ],
      clientReferences: [
        {
          id: "client-skande",
          name: "Skande Bygg AS",
          sector: "Næringsentreprenør",
          logoId: "skande",
        },
        {
          id: "client-fjord",
          name: "Fjord Entreprenør",
          sector: "Totalentreprenør",
          logoId: "fjord",
        },
        {
          id: "client-atelier",
          name: "Atelier Vest",
          sector: "Arkitektkontor",
          logoId: "atelier",
        },
        {
          id: "client-eiendom",
          name: "Nordic Eiendom Drift",
          sector: "Eiendomsdrift",
          logoId: "eiendom",
        },
      ],
      testimonials: [
        {
          id: "test-1",
          quote:
            "Vi totalrenoverte hele badet og gruet oss litt til prosessen, men det hele gikk overraskende rolig for seg. Alt ble forklart tydelig, det var ryddig hjemme hver ettermiddag, og både dusjsonen og gulvet ser helt strøkent ut.",
          attribution: "Henrik Solberg",
          projectType: "Boligeier, Nordstrand — Baderomsrenovering",
        },
        {
          id: "test-2",
          quote:
            "At én spesialist tok fullt eierskap til hovedvestibylen gjorde fremdriftsplanen langt enklere å styre. De holdt hver milepæl, samarbeidet smidig med de andre fagene og overleverte uten anmerkninger.",
          attribution: "Maren Lindqvist",
          projectType: "Prosjektleder — Næringsflis",
        },
        {
          id: "test-3",
          quote:
            "Den innfelte fiskebensveggen og de 45-graders gjærede basaltkantene traff snekkerdetaljene på millimeteren. Å jobbe med en flislegger som faktisk leser arbeidstegninger og bryr seg om fugegeometri utgjør hele forskjellen.",
          attribution: "Jonas Vestergaard",
          projectType: "Senior interiørarkitekt — Spesial- og designflis",
        },
        {
          id: "test-4",
          quote:
            "Vi ønsket de samme steinflisene helt fra gangen og inn på kjøkkenet uten metallister i døråpningene. Fugelinjene går snorrett gjennom hele etasjen, og gulvet ligger helt plant.",
          attribution: "Ingrid Haugen",
          projectType: "Boligeier, Bærum — Flislegging for bolig",
        },
      ],
    },
    contactContent: {
      headingLine1: "Diskuter ditt",
      headingLine2: "neste prosjekt.",
      intro:
        "Del noen korte detaljer om rommet, ønsket tidsplan og beliggenhet. Vi svarer direkte for å avtale befaring eller gi et teknisk prisoverslag.",
      serviceAreaLabel: "Tjenesteområde",
      serviceAreaValue: "Oslo og Akershus (Stor-Oslo)",
      emailLabel: "Direkte e-post",
      emailValue: "info@dakiflis.no",
      phoneLabel: "Telefon",
      phoneValue: "+47 966 55 658",
      form: {
        nameLabel: "Ditt navn",
        namePlaceholder: "Fullt navn eller firma",
        contactLabel: "E-post eller telefon",
        contactPlaceholder: "navn@domene.no eller +47 ...",
        projectTypeLabel: "Prosjekttype",
        outlineLabel: "Prosjektbeskrivelse",
        outlinePlaceholder:
          "Sted i Oslo og Akershus, omtrentlig areal eller antall rom, ønsket oppstart...",
        submitLabel: "Send forespørsel",
        submittingLabel: "Sender forespørsel…",
        privacyNotice:
          "Opplysningene dine brukes kun til å besvare prosjektforespørselen din.",
        errors: {
          nameRequired: "Vennligst oppgi navn eller firmanavn.",
          contactRequired: "Vennligst oppgi e-postadresse eller telefonnummer.",
          emailInvalid: "Vennligst oppgi en gyldig e-postadresse.",
          contactInvalid:
            "Vennligst oppgi et gyldig telefonnummer (minst 8 siffer) eller e-postadresse.",
          outlineTooShort:
            "Beskriv prosjektet kort før du sender (minst 10 tegn).",
          submitFailed:
            "Noe gikk galt ved sending av forespørselen. Prøv igjen, eller kontakt oss direkte på info@dakiflis.no / +47 966 55 658.",
        },
        confirmationPrefix: "Takk,",
        confirmationMiddle: ". Forespørselen din om",
        confirmationSuffix:
          "er mottatt — vi tar kontakt på e-post eller telefon så snart som mulig.",
      },
    },
    footerContent: {
      statement:
        "DAKIFLIS leverer spesialisert flislegging og baderomsrenovering i Oslo og Akershus — fra store næringsgulv til krevende arkitektoniske detaljer. Hvert prosjekt følges tett fra første oppmerking til ferdig fuge.",
      navAriaLabel: "Bunnavigasjon",
      copyright: "© 2026 DAKIFLIS. Alle rettigheter forbeholdt.",
      websiteByPrefix: "Nettside av",
      backToTop: "Til toppen ↑",
    },
  },
  en: {
    locale: "en",
    htmlLang: "en",
    metadata: {
      title: "DAKIFLIS | Beyond Ordinary Tiling — Specialist Tiling in Norway",
      description:
        "DAKIFLIS delivers expert tiling solutions and exceptional craftsmanship across Oslo & Akershus, Norway. Industrial and commercial tiling, residential tiling, bespoke and feature tiling, and complete bathroom renovations.",
      ogTitle: "DAKIFLIS | Beyond Ordinary Tiling",
      ogDescription:
        "Expert tiling solutions. Exceptional craftsmanship. From large-scale projects to intricate details.",
      ogLocale: "en_GB",
      canonical: "/en",
    },
    siteMeta: {
      brandName: "DAKIFLIS",
      country: "Norway",
      returnToTopLabel: "DAKIFLIS — return to top",
      primaryNavLabel: "Primary navigation",
      mobileNavLabel: "Mobile navigation",
      mobileSectionsLabel: "Mobile sections",
      menuLabel: "Menu",
      closeLabel: "Close",
      drawerTagline:
        "Specialist tiling & bathroom renovations across Oslo & Akershus.",
      languageSwitcherLabel: "Select language",
      heroHeadlineLine1: "Beyond Ordinary",
      heroHeadlineLine2: "Tiling.",
      heroSupporting:
        "Expert tiling solutions. Exceptional craftsmanship. From large-scale projects to intricate details.",
      heroCta: "Discuss a project",
      heroSecondaryCta: "Explore services",
      heroImage: "/images/hero-tiling.jpg",
      heroImageAlt:
        "Minimalist Nordic architectural hall with large-format dark slate floor tiles and limestone wall cladding in raking daylight",
      disciplinesAriaLabel: "Service disciplines",
      navigation: [
        { label: "About", href: "#about" },
        { label: "Services", href: "#services" },
        { label: "Clients", href: "#clients" },
        { label: "Contact", href: "#contact" },
      ],
    },
    aboutContent: {
      headingLine1: "One specialist,",
      headingLine2: "built for scale.",
      leadStatement:
        "Led by an experienced Norwegian tiling specialist, each commission is delivered hands-on — partnering with trusted trade colleagues whenever project scale demands.",
      paragraphs: [
        "Good tiling is defined long before the first tile leaves its crate. Subfloor flatness, moisture barriers, expansion tolerances, and joint alignment across rooms determine whether a surface lasts decades without movement or lippage.",
        "We operate without corporate layers. You work directly with the specialist planning the layout, cutting the miters, and signing off every joint — supported by a curated network of vetted Norwegian tilers and plumbers for larger commercial or full-renovation scopes.",
      ],
      principles: [
        {
          title: "Direct accountability",
          detail:
            "One lead craftsman oversees layout geometry, material inspection, and final handover from start to finish.",
        },
        {
          title: "Flexible project capacity",
          detail:
            "Single-specialist precision for bespoke residential rooms, scaled with trusted colleagues for commercial halls.",
        },
        {
          title: "Technical preparation",
          detail:
            "Laser-leveled substrates, calibrated adhesives, and documented wet-room waterproofing before visible work begins.",
        },
        {
          title: "Architectural dialogue",
          detail:
            "Working alongside builders, architects, and private homeowners to align grout lines with doors, drains, and light.",
        },
      ],
      image: "/images/about-craft.jpg",
      imageAlt:
        "Close-up of a master tiler aligning dark slate tiles with a steel notched trowel and leveling clip",
    },
    servicesContent: {
      headingLine1: "Four disciplines,",
      headingLine2: "one standard.",
      intro:
        "From high-traffic commercial floors to intricate mitered details and complete bathroom renovations, every discipline receives the same structural rigor.",
      featureTablistLabel: "Bespoke tiling detailing methods",
      specLabels: {
        tolerance: "Joint tolerance",
        preparation: "Preparation",
        application: "Typical application",
      },
      items: [
        {
          id: "industrial-commercial",
          anchorId: "service-commercial-heading",
          title: "Industrial & Commercial Tiling",
          summary:
            "Reliable specialist execution for high-traffic public interiors, retail spaces, hospitality lobbies, and demanding technical environments.",
          scope: [
            "Commercial flooring & circulation zones",
            "Large-format rectified porcelain slabs",
            "Industrial & heavy-load installations",
            "Public buildings & architectural lobbies",
          ],
          positioning:
            "Planned for tight schedules, strict flatness tolerances, and uninterrupted durability under daily commercial load.",
          image: "/images/service-commercial.jpg",
          imageAlt:
            "Expansive minimalist Norwegian commercial lobby laid with large-format dark stone floor tiles",
          imageWidth: 1200,
          imageHeight: 900,
        },
        {
          id: "residential",
          anchorId: "service-residential-heading",
          title: "Residential Tiling",
          summary:
            "Clean, enduring floor and wall tiling across private homes, kitchens, hallways, and living spaces in both new builds and renovations.",
          scope: [
            "Continuous living & kitchen floors",
            "Wall tiling & architectural plinths",
            "New-build residential developments",
            "Private home upgrades & extensions",
          ],
          positioning:
            "Executed with quiet precision so tile planes, skirtings, and thresholds sit flush with the architecture of the home.",
          image: "/images/service-residential.jpg",
          imageAlt:
            "Modern Norwegian residential living and kitchen space with matte large-format stone floor tiling",
          imageWidth: 1200,
          imageHeight: 900,
        },
        {
          id: "specialist-feature",
          anchorId: "service-specialist-heading",
          title: "Bespoke & Feature Tiling",
          summary:
            "Detail-intensive architectural installations requiring custom layout math, complex cuts, and bespoke surface transitions beyond standard tiling.",
          scope: [
            "Herringbone, chevron & geometric layouts",
            "45-degree mitered corners & reveals",
            "Intricate mosaic & curved planes",
            "Bespoke feature walls & hearths",
          ],
          positioning:
            "Built for projects where the tilework itself is the focal architectural surface and every millimeter shows.",
          image: "/images/service-specialist.jpg",
          imageAlt:
            "Recessed architectural feature wall combining herringbone mosaic tilework and mitered basalt corners",
          imageWidth: 960,
          imageHeight: 1280,
        },
        {
          id: "bathroom-renovations",
          anchorId: "service-bathroom-heading",
          title: "Bathroom Renovations",
          summary:
            "Specialist bathroom and wet-room renovations — uniting substrate preparation, waterproofing membranes, floor falls, and precision tiling.",
          scope: [
            "Full bathroom & wet-room renovations",
            "Certified membrane & slope construction",
            "Silicone sealing & precision finishing",
            "Recessed niches & linear drains",
          ],
          positioning:
            "Delivered in smooth coordination with licensed plumbers and electricians, from strip-out and membrane work through tile setting and final sealing.",
          image: "/images/service-bathroom.jpg",
          imageAlt:
            "Minimalist Nordic wet-room bathroom with floor-to-ceiling matte stone tiles, recessed niche, and linear floor drain",
          imageWidth: 1200,
          imageHeight: 900,
        },
      ],
      featureTechniques: [
        {
          id: "herringbone",
          label: "Herringbone & Chevron",
          title: "Axial symmetry across walls and floors",
          description:
            "Center-line calibration ensures full, balanced cuts at perimeter walls, niches, and thresholds with uniform joint width throughout.",
          jointTolerance: "2 mm calibrated joint",
          substrateNote: "Laser-mapped reference axis prior to adhesive bed",
          application: "Feature walls, entry galleries, wet-room focal zones",
          patternType: "herringbone",
        },
        {
          id: "mitered",
          label: "45° Mitered Edges",
          title: "Seamless stone-like corners without metal trim",
          description:
            "Wet-cut and diamond-honed 45-degree miters bonded with color-matched resin create monolithic corners around niches, benches, and window reveals.",
          jointTolerance: "1.0 – 1.5 mm resin-filled arris",
          substrateNote: "Rigid corner reinforcement and back-buttered edges",
          application: "Shower niches, window jambs, architectural plinths",
          patternType: "mitered",
        },
        {
          id: "mosaic",
          label: "Mosaic & Curves",
          title: "Sheet-matched transitions and contoured radii",
          description:
            "Micro-format tiles and curved wet-room walls are dry-laid and staggered so sheet seams disappear completely under raking light.",
          jointTolerance: "1.0 – 2.0 mm uniform grid",
          substrateNote: "Skim-coated substrate contoured to constant radius",
          application: "Curved shower enclosures, spa benches, custom backsplashes",
          patternType: "mosaic",
        },
        {
          id: "bookmatched",
          label: "Large-Format Walls",
          title: "Continuous planes with minimal interruption",
          description:
            "Oversized porcelain and stone slabs up to 1200 × 2400 mm are mechanically leveled and back-buttered for full-contact adhesion across tall walls.",
          jointTolerance: "2 mm rectified seam",
          substrateNote: "100% solid-bed notched coverage and vacuum handling",
          application: "Double-height lobbies, fireplace walls, monolithic bathrooms",
          patternType: "bookmatched",
        },
      ],
    },
    clientsContent: {
      headingLine1: "Selected work",
      headingLine2: "and clients.",
      intro:
        "Selected tiling and renovation work across commercial, residential, and feature projects—alongside the clients and builders we partner with.",
      filterAriaLabel: "Filter projects by service category",
      carouselAriaLabel: "Selected projects",
      browseAriaLabel: "Browse selected projects",
      prevProjectsLabel: "Previous projects",
      nextProjectsLabel: "Next projects",
      trustedByHeading: "Trusted by",
      feedbackHeading: "Client feedback",
      prevFeedbackLabel: "Previous client feedback",
      nextFeedbackLabel: "Next client feedback",
      filters: [
        { id: "all", label: "All disciplines" },
        { id: "industrial-commercial", label: "Industrial & Commercial" },
        { id: "residential", label: "Residential" },
        { id: "specialist-feature", label: "Bespoke & Feature" },
        { id: "bathroom-renovations", label: "Bathroom Renovations" },
      ],
      projects: [
        {
          id: "proj-commercial-atrium",
          title: "Public Atrium & Gallery Floor",
          category: "industrial-commercial",
          categoryLabel: "Industrial & Commercial",
          location: "Oslo",
          format: "1200 × 1200 mm Honed Porcelain",
          summary:
            "Continuous large-format floor installation engineered for high footfall and uninterrupted sightlines along tall perimeter glazing.",
          image: "/images/service-commercial.jpg",
          imageAlt:
            "Large-format monochrome commercial lobby floor with long perspective grout alignment",
        },
        {
          id: "proj-specialist-alcove",
          title: "Mitered Basalt & Herringbone Alcove",
          category: "specialist-feature",
          categoryLabel: "Bespoke & Feature Tiling",
          location: "Frogner, Oslo",
          format: "Honed Basalt & Fine Ceramic",
          summary:
            "Recessed architectural wall framing precision herringbone ceramic inserts inside mitered dark stone surrounds.",
          image: "/images/service-specialist.jpg",
          imageAlt:
            "Mitered dark basalt surround framing precision herringbone feature tilework",
        },
        {
          id: "proj-residential-living",
          title: "Monolithic Kitchen & Living Plinth",
          category: "residential",
          categoryLabel: "Residential Tiling",
          location: "Bærum, Akershus",
          format: "900 × 900 mm Matte Limestone-Look",
          summary:
            "Seamless residential floor plane extending across kitchen, hallway, and flush-set stone skirting.",
          image: "/images/service-residential.jpg",
          imageAlt:
            "Residential Nordic kitchen and living space with continuous matte stone-look floor tiles",
        },
        {
          id: "proj-bathroom-wetroom",
          title: "Slate Wet-Room & Linear Drain",
          category: "bathroom-renovations",
          categoryLabel: "Bathroom Renovations",
          location: "Asker, Akershus",
          format: "600 × 1200 mm Slate & Linear Drain",
          summary:
            "Complete bathroom tiling and waterproofing integrating membrane sealing, envelope-cut shower falls, recessed niches, and flush drain framing.",
          image: "/images/service-bathroom.jpg",
          imageAlt:
            "Monochrome slate wet-room bathroom with recessed niche and flush floor drain",
        },
      ],
      clientReferences: [
        {
          id: "client-skande",
          name: "Skande Bygg AS",
          sector: "Commercial Contractor",
          logoId: "skande",
        },
        {
          id: "client-fjord",
          name: "Fjord Entreprenør",
          sector: "General Contractor",
          logoId: "fjord",
        },
        {
          id: "client-atelier",
          name: "Atelier Vest",
          sector: "Architectural Studio",
          logoId: "atelier",
        },
        {
          id: "client-eiendom",
          name: "Nordic Eiendom Drift",
          sector: "Property Maintenance",
          logoId: "eiendom",
        },
      ],
      testimonials: [
        {
          id: "test-1",
          quote:
            "We renovated our whole bathroom and were dreading the disruption, but the process felt surprisingly calm. Everything was explained clearly, the house was left tidy each evening, and the finished shower and floor look fantastic.",
          attribution: "Henrik Solberg",
          projectType: "Homeowner, Nordstrand — Bathroom Renovation",
        },
        {
          id: "test-2",
          quote:
            "Having one specialist take full ownership of our main lobby floor made the build schedule far easier to manage. They hit every milestone, worked smoothly alongside the other trades, and handed over with zero snags.",
          attribution: "Maren Lindqvist",
          projectType: "Project Manager — Commercial Tiling",
        },
        {
          id: "test-3",
          quote:
            "The recessed herringbone wall and 45-degree mitered basalt reveals lined up cleanly with the surrounding joinery. Working with a tiler who genuinely reads architectural drawings and cares about joint geometry makes all the difference.",
          attribution: "Jonas Vestergaard",
          projectType: "Senior Interior Architect — Bespoke & Feature Tiling",
        },
        {
          id: "test-4",
          quote:
            "We wanted the same stone tiles running straight from the hallway into the kitchen without metal strips at the doorways. The lines flow right through the ground floor, and everything sits completely flat underfoot.",
          attribution: "Ingrid Haugen",
          projectType: "Homeowner, Bærum — Residential Tiling",
        },
      ],
    },
    contactContent: {
      headingLine1: "Discuss your",
      headingLine2: "next project.",
      intro:
        "Share brief details about your space, timeline, and location. We respond directly to arrange a site review or technical estimate.",
      serviceAreaLabel: "Service area",
      serviceAreaValue: "Oslo & Akershus (Greater Oslo Region)",
      emailLabel: "Direct email",
      emailValue: "info@dakiflis.no",
      phoneLabel: "Telephone",
      phoneValue: "+47 966 55 658",
      form: {
        nameLabel: "Your name",
        namePlaceholder: "Full name or company",
        contactLabel: "Email or telephone",
        contactPlaceholder: "name@domain.no or +47 ...",
        projectTypeLabel: "Project Type",
        outlineLabel: "Project outline",
        outlinePlaceholder:
          "Location in Oslo & Akershus, approximate area or room count, preferred timeline...",
        submitLabel: "Send project enquiry",
        submittingLabel: "Sending enquiry…",
        privacyNotice:
          "Your details are used solely to respond to your project enquiry.",
        errors: {
          nameRequired: "Please enter your name or company name.",
          contactRequired: "Please provide an email address or phone number.",
          emailInvalid: "Please enter a valid email address.",
          contactInvalid:
            "Please enter a valid phone number (at least 8 digits) or email address.",
          outlineTooShort:
            "Please share a short outline of your project (at least 10 characters).",
          submitFailed:
            "Something went wrong while sending your enquiry. Please try again, or contact us directly at info@dakiflis.no / +47 966 55 658.",
        },
        confirmationPrefix: "Thank you,",
        confirmationMiddle: ". Your enquiry regarding",
        confirmationSuffix:
          "has been received — we will respond shortly via email or phone to discuss your project.",
      },
    },
    footerContent: {
      statement:
        "DAKIFLIS delivers specialist tiling and bathroom renovations across Oslo & Akershus — from large-scale commercial floors to intricate architectural details. Every project is overseen hands-on from initial layout geometry to final joint inspection.",
      navAriaLabel: "Footer navigation",
      copyright: "© 2026 DAKIFLIS. All rights reserved.",
      websiteByPrefix: "Website by",
      backToTop: "Back to top ↑",
    },
  },
};

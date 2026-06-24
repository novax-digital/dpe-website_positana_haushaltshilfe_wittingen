export type LandingPageKind = "location" | "service";

export type LandingPageFaq = {
  question: string;
  answer: string;
};

export type LandingPageSection = {
  title: string;
  body: string;
  items?: string[];
};

export type LandingPage = {
  kind: LandingPageKind;
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  breadcrumbLabel: string;
  h1: string;
  eyebrow: string;
  lead: string;
  intro: string;
  areaServed: string;
  serviceType: string;
  primaryKeyword: string;
  keywords: string[];
  highlights: string[];
  sections: LandingPageSection[];
  situations: string[];
  faqs: LandingPageFaq[];
  priority: string;
};

type LocationArea = {
  name: string;
  slug: string;
  nearby: string[];
  intro: string;
  priority?: string;
};

type ServicePageTemplate = {
  slug: string;
  title: string;
  serviceType: string;
  lead: string;
  intro: string;
  highlights: string[];
  sections: LandingPageSection[];
  situations: string[];
  faqs: LandingPageFaq[];
  priority?: string;
};

const toTextList = (items: string[]) => {
  if (items.length <= 1) {
    return items[0] ?? "";
  }

  return `${items.slice(0, -1).join(", ")} und ${items.at(-1)}`;
};

const LOCATION_AREAS: LocationArea[] = [
  {
    name: "Wittingen",
    slug: "wittingen",
    priority: "0.82",
    nearby: ["Knesebeck", "Radenbeck", "Ohrdorf", "Glüsingen"],
    intro:
      "Direkt in Wittingen sind kurze Wege, verlässliche Zeiten und feste Ansprechpartner besonders wichtig. Wir stimmen Haushaltshilfe, Begleitung und Fahrdienste so ab, dass der Alltag zu Hause leichter wird.",
  },
  {
    name: "Knesebeck",
    slug: "knesebeck",
    priority: "0.78",
    nearby: ["Wittingen", "Eutzen", "Zasenbeck", "Oerrel"],
    intro:
      "In Knesebeck unterstützen wir Seniorinnen, Senioren und Angehörige bei den Aufgaben, die im Alltag zu viel werden: Haushalt, Einkauf, Begleitung und praktische Entlastung.",
  },
  {
    name: "Hankensbüttel",
    slug: "hankensbuettel",
    priority: "0.74",
    nearby: ["Wittingen", "Dedelstorf", "Obernholz", "Steinhorst"],
    intro:
      "Für Hankensbüttel und umliegende Orte prüfen wir gemeinsam, welche Unterstützung planbar möglich ist und wie Entlastungsleistungen sinnvoll eingesetzt werden können.",
  },
  {
    name: "Wesendorf",
    slug: "wesendorf",
    nearby: ["Wahrenholz", "Ummern", "Groß Oesingen", "Schönewörde"],
    intro:
      "In Wesendorf entsteht Unterstützungsbedarf oft schrittweise. Wir helfen, Haushalt, Termine und Begleitung im Alltag frühzeitig gut zu organisieren.",
  },
  {
    name: "Groß Oesingen",
    slug: "gross-oesingen",
    nearby: ["Wesendorf", "Ummern", "Hankensbüttel", "Wahrenholz"],
    intro:
      "Für Groß Oesingen planen wir Haushaltshilfe und Alltagsbegleitung so, dass Angehörige entlastet werden und Kundinnen und Kunden möglichst selbstständig zu Hause bleiben können.",
  },
  {
    name: "Wahrenholz",
    slug: "wahrenholz",
    nearby: ["Wesendorf", "Schönewörde", "Betzhorn", "Teichgut"],
    intro:
      "In Wahrenholz geht es häufig um verlässliche Hilfe im Haushalt, regelmäßige Einkäufe und Begleitung zu Terminen. Wir beraten persönlich zu Bedarf und Abrechnung.",
  },
  {
    name: "Dedelstorf",
    slug: "dedelstorf",
    nearby: ["Hankensbüttel", "Obernholz", "Steinhorst", "Wittingen"],
    intro:
      "Rund um Dedelstorf zählt eine realistische Einsatzplanung. Wir besprechen, welche hauswirtschaftliche Unterstützung und Begleitung im Einzelfall möglich ist.",
  },
  {
    name: "Obernholz",
    slug: "obernholz",
    nearby: ["Hankensbüttel", "Sprakensehl", "Steinhorst", "Dedelstorf"],
    intro:
      "In Obernholz und den Ortsteilen unterstützen wir dort, wo Haus, Garten, Einkäufe oder Wege zu Terminen im Alltag zunehmend belasten.",
  },
  {
    name: "Brome",
    slug: "brome",
    nearby: ["Tülau", "Parsau", "Rühen", "Ehra-Lessien"],
    intro:
      "Für Brome stimmen wir im Gespräch ab, ob Haushaltshilfe, Fahrdienste oder Alltagsbegleitung aktuell verfügbar und passend planbar sind.",
  },
  {
    name: "Gifhorn",
    slug: "gifhorn",
    nearby: ["Gamsen", "Kästorf", "Wilsche", "Sassenburg"],
    intro:
      "Für Gifhorn prüfen wir im Einzelfall, welche Leistungen möglich sind. Wichtig ist eine klare Abstimmung zu Bedarf, Fahrwegen und regelmäßigen Einsatzzeiten.",
  },
];

const commonLocationSituations = [
  "Haushalt, Einkauf oder Wäsche werden zunehmend anstrengend",
  "Angehörige brauchen regelmäßige und planbare Entlastung",
  "der Entlastungsbetrag nach § 45b SGB XI soll sinnvoll genutzt werden",
  "Termine, Einkäufe oder Besuche sind ohne Begleitung unsicher",
  "das Zuhause soll vertrauter Lebensmittelpunkt bleiben",
];

const createLocationPage = (area: LocationArea): LandingPage => ({
  kind: "location",
  slug: `haushaltshilfe-${area.slug}`,
  title: `Haushaltshilfe in ${area.name}`,
  seoTitle: `Haushaltshilfe ${area.name} | Positana Haushaltshilfe Wittingen`,
  description: `Haushaltshilfe in ${area.name} und Umgebung: Reinigung, Einkaufshilfe, Alltagsbegleitung, Fahrdienste und Abrechnung über Entlastungsleistungen.`,
  breadcrumbLabel: `Haushaltshilfe ${area.name}`,
  h1: `Haushaltshilfe in ${area.name}`,
  eyebrow: "Haushaltshilfe vor Ort",
  lead: `Wenn der Alltag in ${area.name} Unterstützung braucht, hilft Positana Haushaltshilfe Wittingen mit zuverlässiger Haushaltshilfe, Begleitung und persönlicher Beratung zur Abrechnung.`,
  intro: area.intro,
  areaServed: area.name,
  serviceType: "Haushaltshilfe",
  primaryKeyword: `Haushaltshilfe ${area.name}`,
  keywords: [
    `Haushaltshilfe ${area.name}`,
    `Alltagsbegleitung ${area.name}`,
    `Fahrdienst ${area.name}`,
    `Seniorenbetreuung ${area.name}`,
    `Entlastungsbetrag ${area.name}`,
    `Positana Haushaltshilfe ${area.name}`,
  ],
  highlights: [`Beratung für ${area.name} und Umgebung`, "Haushalt, Einkauf und Begleitung", "Direkte Abrechnung mit Pflegekassen"],
  sections: [
    {
      title: `Unterstützung zu Hause in ${area.name}`,
      body: `Wir schauen gemeinsam, welche Aufgaben im Alltag wirklich entlasten: Reinigung, Wäsche, Einkäufe, Mahlzeiten, Botengänge, Begleitung zu Terminen oder Gesellschaft im Alltag. Die Unterstützung wird nicht als starres Paket geplant, sondern passend zur Wohnsituation in ${area.name}.`,
      items: [
        "persönliche Einschätzung des Unterstützungsbedarfs",
        "feste Absprachen zu Zeiten, Umfang und Aufgaben",
        "transparente Beratung zu Pflegekasse, Entlastungsbetrag und Eigenanteilen",
      ],
    },
    {
      title: "Mehr Sicherheit und Entlastung",
      body:
        "Oft sind es kleine Dinge, die den Alltag schwer machen: volle Einkaufstaschen, Wäsche, Fenster, Wege zu Arztterminen oder fehlende Gesellschaft. Regelmäßige Hilfe schafft Struktur und nimmt Angehörigen spürbar Druck.",
      items: [
        "hauswirtschaftliche Hilfe und Wäschepflege",
        "Einkäufe, Botengänge und Fahrdienste",
        "Alltagsbegleitung, Gespräche und Spaziergänge",
      ],
    },
    {
      title: `Versorgung im Raum ${area.name} planen`,
      body: `Zum möglichen Einzugsgebiet gehören je nach Kapazität auch Orte wie ${toTextList(area.nearby)}. Wir prüfen im Gespräch, welche Einsätze sinnvoll und verlässlich möglich sind.`,
    },
  ],
  situations: commonLocationSituations,
  faqs: [
    {
      question: `Kommt Positana Haushaltshilfe nach ${area.name}?`,
      answer: `Wir unterstützen Menschen im Raum Wittingen und im Landkreis Gifhorn. Für ${area.name} prüfen wir im Beratungsgespräch die aktuelle Kapazität, den gewünschten Umfang und passende Einsatzzeiten.`,
    },
    {
      question: `Welche Leistungen sind in ${area.name} möglich?`,
      answer:
        "Möglich sind je nach Bedarf Haushaltshilfe, Alltagsbegleitung, Fahrdienste, Einkaufshilfe und praktische Unterstützung rund ums Zuhause.",
    },
    {
      question: "Kann über die Pflegekasse abgerechnet werden?",
      answer:
        "Bei vorhandenem Pflegegrad kann häufig der Entlastungsbetrag nach § 45b SGB XI genutzt werden. Wir beraten, welche Möglichkeiten in Ihrer Situation bestehen.",
    },
  ],
  priority: area.priority ?? "0.72",
});

const SERVICE_PAGE_TEMPLATES: ServicePageTemplate[] = [
  {
    slug: "haushaltshilfe-senioren",
    title: "Haushaltshilfe",
    serviceType: "Haushaltshilfe",
    lead: "Haushaltshilfe entlastet bei den täglichen Aufgaben, die Kraft kosten und trotzdem erledigt werden müssen.",
    intro:
      "Wir übernehmen hauswirtschaftliche Aufgaben zuverlässig und respektvoll, damit das eigene Zuhause gepflegt, sicher und vertraut bleibt.",
    highlights: ["Reinigung und Wäschepflege", "Einkauf und Botengänge", "Mahlzeiten und Ordnung"],
    sections: [
      {
        title: "Praktische Hilfe im Haushalt",
        body:
          "Wir stimmen mit Ihnen ab, welche Aufgaben regelmäßig oder zeitweise übernommen werden sollen. Dabei geht es immer um konkrete Entlastung im Alltag.",
        items: ["Wohnungsreinigung und Fenster", "Wäsche waschen, bügeln und zusammenlegen", "Einkäufe planen und erledigen"],
      },
      {
        title: "So selbstständig wie möglich",
        body:
          "Gute Haushaltshilfe nimmt nicht mehr ab als nötig. Wer mitmachen möchte, kann eingebunden bleiben; wer Ruhe braucht, darf sich verlassen.",
      },
      {
        title: "Abrechnung transparent klären",
        body:
          "Bei Pflegegrad kann der Entlastungsbetrag genutzt werden. Wir erklären, welche Leistungen möglich sind und wie die direkte Abrechnung funktioniert.",
      },
    ],
    situations: [
      "Reinigung, Wäsche oder Einkauf werden körperlich zu schwer",
      "nach Krankheit oder Krankenhausaufenthalt wird zeitweise Hilfe benötigt",
      "Angehörige können den Haushalt nicht dauerhaft mittragen",
      "regelmäßige Unterstützung soll den Alltag stabilisieren",
    ],
    faqs: [
      {
        question: "Was gehört zur Haushaltshilfe?",
        answer:
          "Zur Haushaltshilfe gehören je nach Absprache Reinigung, Wäschepflege, Einkaufen, Botengänge, leichte Gartenarbeit, Müllentsorgung und weitere hauswirtschaftliche Aufgaben.",
      },
      {
        question: "Ist Haushaltshilfe auch ohne Pflegegrad möglich?",
        answer:
          "Ja, Unterstützung kann auch privat vereinbart werden. Mit Pflegegrad bestehen zusätzliche Finanzierungsmöglichkeiten über Entlastungsleistungen.",
      },
    ],
  },
  {
    slug: "alltagsbegleitung",
    title: "Alltagsbegleitung",
    serviceType: "Alltagsbegleitung",
    lead: "Alltagsbegleitung schenkt Zeit, Aufmerksamkeit und Sicherheit, wenn Wege oder Tage allein schwerer werden.",
    intro:
      "Manchmal braucht es vor allem jemanden an der Seite: für Gespräche, Spaziergänge, Termine, Erinnerungen und kleine Aktivitäten.",
    highlights: ["Gesellschaft und Gespräche", "Begleitung zu Terminen", "Aktivierung im Alltag"],
    sections: [
      {
        title: "Zeit und Orientierung",
        body:
          "Unsere Alltagsbegleitung unterstützt dort, wo Einsamkeit, Unsicherheit oder fehlende Mobilität den Alltag einschränken.",
        items: ["gemeinsame Spaziergänge", "Vorlesen, Gespräche und kleine Aktivitäten", "Erinnerungspflege und Gedächtnistraining"],
      },
      {
        title: "Termine sicher wahrnehmen",
        body:
          "Wir begleiten zu Arztterminen, Behörden, Apotheken oder Besuchen und achten darauf, dass Wege ruhig und verlässlich ablaufen.",
      },
      {
        title: "Entlastung für Angehörige",
        body:
          "Regelmäßige Begleitung gibt Angehörigen planbare Zeitfenster und ihren Liebsten eine vertraute Person im Alltag.",
      },
    ],
    situations: [
      "Termine außerhalb des Hauses lösen Unsicherheit aus",
      "Angehörige wünschen regelmäßige Gesellschaft und Aktivierung",
      "Spaziergänge oder Besuche sollen wieder möglich werden",
      "Demenz oder Vergesslichkeit erfordert ruhige Begleitung",
    ],
    faqs: [
      {
        question: "Was macht eine Alltagsbegleitung?",
        answer:
          "Sie begleitet im Alltag, leistet Gesellschaft, unterstützt bei Terminen, Spaziergängen, Aktivitäten und hilft dabei, Struktur und Sicherheit zu erhalten.",
      },
      {
        question: "Kann Alltagsbegleitung mit Haushaltshilfe kombiniert werden?",
        answer:
          "Ja, häufig ist eine Kombination sinnvoll. Wir stimmen die Aufgaben so ab, dass sie zur Situation und zu den vorhandenen Budgets passen.",
      },
    ],
  },
  {
    slug: "fahrdienste",
    title: "Fahrdienste",
    serviceType: "Fahrdienste",
    lead: "Fahrdienste helfen, mobil zu bleiben, auch wenn eigene Wege unsicher oder nicht mehr allein möglich sind.",
    intro:
      "Wir begleiten Kundinnen und Kunden sicher zu Arztterminen, Einkäufen, Therapien, Besuchen und anderen wichtigen Wegen.",
    highlights: ["Arzt- und Therapiefahrten", "Einkaufsfahrten", "Begleitung vor Ort"],
    sections: [
      {
        title: "Sicher ankommen",
        body:
          "Unser Fahrdienst ist mehr als eine Fahrt von A nach B. Auf Wunsch begleiten wir bis zur Anmeldung, warten nach Absprache und unterstützen beim sicheren Heimweg.",
        items: ["Fahrten zu Arztterminen", "Fahrten zu Therapien und Reha", "Besuche bei Familie und Freunden"],
      },
      {
        title: "Mobilität im Alltag erhalten",
        body:
          "Regelmäßige Wege zum Einkauf, zur Apotheke oder zu sozialen Kontakten helfen, Selbstständigkeit und Teilhabe zu bewahren.",
      },
      {
        title: "Planung und Abrechnung",
        body:
          "Wir klären im Vorfeld Strecke, Zeitbedarf und mögliche Abrechnungswege. So gibt es keine Überraschungen.",
      },
    ],
    situations: [
      "Arzttermine sollen nicht allein wahrgenommen werden",
      "Einkäufe oder Apothekengänge sind ohne Auto schwierig",
      "Angehörige können Fahrten nicht regelmäßig übernehmen",
      "soziale Besuche sollen wieder besser möglich werden",
    ],
    faqs: [
      {
        question: "Sind Fahrdienste auch mit Begleitung möglich?",
        answer:
          "Ja, auf Wunsch begleiten wir nicht nur während der Fahrt, sondern unterstützen auch vor Ort, zum Beispiel bei Arztterminen oder Einkäufen.",
      },
      {
        question: "Muss ich regelmäßig buchen?",
        answer:
          "Nein. Fahrdienste können je nach Kapazität regelmäßig oder für einzelne Termine abgestimmt werden.",
      },
    ],
  },
  {
    slug: "hausmeisterdienst",
    title: "Hausmeisterdienst",
    serviceType: "Hausmeisterdienst",
    lead: "Der Hausmeisterdienst entlastet bei Aufgaben rund um Haus, Garten und Winterdienst.",
    intro:
      "Wenn Garten, kleine Reparaturen, Möbel oder Wege im Winter zur Belastung werden, schafft praktische Hilfe Ruhe und Sicherheit.",
    highlights: ["Garten und Winterdienst", "Kleine Reparaturen", "Sicheres Wohnumfeld"],
    sections: [
      {
        title: "Hilfe rund ums Zuhause",
        body:
          "Wir unterstützen bei praktischen Aufgaben, die körperlich anstrengend sind oder im Alltag liegen bleiben.",
        items: ["Gartenpflege, Rasen und Laub", "Winterdienst und Wege freihalten", "kleine Reparaturen, Möbel umstellen und Entrümpelung"],
      },
      {
        title: "Entlastung für Seniorinnen und Senioren",
        body:
          "Viele Menschen möchten zu Hause wohnen bleiben, obwohl Haus und Grundstück zunehmend Arbeit machen. Der Hausmeisterdienst reduziert diese Belastung.",
      },
      {
        title: "Mit Alltagshilfe kombinierbar",
        body:
          "Hausmeisterdienst, Haushaltshilfe, Fahrdienste und Alltagsbegleitung können je nach Bedarf zusammen gedacht werden.",
      },
    ],
    situations: [
      "Gartenarbeiten werden körperlich zu schwer",
      "Winterdienst oder Wege rund ums Haus müssen verlässlich erledigt werden",
      "kleine Reparaturen oder Möbelarbeiten bleiben liegen",
      "Angehörige wohnen nicht in der Nähe und brauchen praktische Entlastung",
    ],
    faqs: [
      {
        question: "Welche Aufgaben übernimmt der Hausmeisterdienst?",
        answer:
          "Möglich sind je nach Absprache Gartenpflege, Winterdienst, kleine Reparaturen, Möbel umstellen, Entrümpelungen und weitere praktische Hilfen rund ums Zuhause.",
      },
      {
        question: "Kann der Hausmeisterdienst mit Haushaltshilfe kombiniert werden?",
        answer:
          "Ja, wir stimmen praktische Unterstützung so ab, dass sie zur häuslichen Situation passt.",
      },
    ],
    priority: "0.74",
  },
];

const createServicePage = (service: ServicePageTemplate): LandingPage => ({
  kind: "service",
  slug: `${service.slug}-wittingen`,
  title: `${service.title} in Wittingen`,
  seoTitle: `${service.title} Wittingen | Positana Haushaltshilfe Wittingen`,
  description: `${service.title} in Wittingen und Umgebung: Positana Haushaltshilfe Wittingen berät persönlich zu Bedarf, Abrechnung und Entlastung im Alltag.`,
  breadcrumbLabel: `${service.title} Wittingen`,
  h1: `${service.title} in Wittingen`,
  eyebrow: "Leistung",
  lead: service.lead,
  intro: service.intro,
  areaServed: "Wittingen und Umgebung",
  serviceType: service.serviceType,
  primaryKeyword: `${service.title} Wittingen`,
  keywords: [
    `${service.title} Wittingen`,
    `${service.serviceType} Wittingen`,
    `Positana Haushaltshilfe ${service.title}`,
    "Haushaltshilfe Wittingen",
    "Alltagsbegleitung Wittingen",
  ],
  highlights: service.highlights,
  sections: service.sections,
  situations: service.situations,
  faqs: service.faqs,
  priority: service.priority ?? "0.78",
});

export const LOCATION_LANDING_PAGES: LandingPage[] = LOCATION_AREAS.map(createLocationPage);
export const SERVICE_LANDING_PAGES: LandingPage[] = SERVICE_PAGE_TEMPLATES.map(createServicePage);
export const LANDING_PAGES: LandingPage[] = [...LOCATION_LANDING_PAGES, ...SERVICE_LANDING_PAGES];

export const getLandingPageBySlug = (slug: string) => LANDING_PAGES.find((page) => page.slug === slug) ?? null;

export const getRelatedLandingPages = (page: LandingPage, limit = 6) => {
  const otherLocations = LOCATION_LANDING_PAGES.filter((item) => item.slug !== page.slug);
  const otherServices = SERVICE_LANDING_PAGES.filter((item) => item.slug !== page.slug);

  if (page.kind === "location") {
    return [...SERVICE_LANDING_PAGES, ...otherLocations].slice(0, limit);
  }

  return [LOCATION_LANDING_PAGES[0], ...otherServices, ...otherLocations.slice(1)].filter(Boolean).slice(0, limit);
};

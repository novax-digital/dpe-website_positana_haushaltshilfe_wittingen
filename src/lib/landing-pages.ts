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
      "Direkt in Wittingen ist schnelle Abstimmung besonders wichtig: kurze Wege, feste Ansprechpartner und Pflegeleistungen, die sich gut mit Arztterminen, Angehörigen und vertrauten Routinen verbinden lassen.",
  },
  {
    name: "Knesebeck",
    slug: "knesebeck",
    priority: "0.78",
    nearby: ["Wittingen", "Eutzen", "Zasenbeck", "Oerrel"],
    intro:
      "Als Ortsteil von Wittingen ist Knesebeck eng mit dem lokalen Versorgungsgebiet verbunden. Familien profitieren von persönlicher Beratung und planbarer Unterstützung im Alltag.",
  },
  {
    name: "Hankensbüttel",
    slug: "hankensbuettel",
    nearby: ["Wittingen", "Dedelstorf", "Obernholz", "Steinhorst"],
    intro:
      "In Hankensbüttel und den umliegenden Orten zählt eine verlässliche Pflegeplanung, die ländliche Wege, Angehörige und vorhandene Hilfen sinnvoll zusammenbringt.",
  },
  {
    name: "Wesendorf",
    slug: "wesendorf",
    nearby: ["Wahrenholz", "Ummern", "Groß Oesingen", "Schönewörde"],
    intro:
      "In Wesendorf entsteht Pflege oft aus mehreren kleinen Unterstützungsbedarfen. Wir klären gemeinsam, welche Hilfe wirklich entlastet und im Alltag gut funktioniert.",
  },
  {
    name: "Groß Oesingen",
    slug: "gross-oesingen",
    nearby: ["Wesendorf", "Ummern", "Hankensbüttel", "Wahrenholz"],
    intro:
      "Für Groß Oesingen planen wir Pflege so, dass Versorgung, Haushaltsunterstützung und Angehörigenentlastung möglichst gut zusammenpassen.",
  },
  {
    name: "Wahrenholz",
    slug: "wahrenholz",
    nearby: ["Wesendorf", "Schönewörde", "Betzhorn", "Teichgut"],
    intro:
      "In Wahrenholz unterstützen wir Familien dabei, Pflegebedarf früh zu sortieren und eine Versorgung aufzubauen, die Sicherheit gibt, ohne Selbstständigkeit unnötig einzuschränken.",
  },
  {
    name: "Dedelstorf",
    slug: "dedelstorf",
    nearby: ["Hankensbüttel", "Obernholz", "Steinhorst", "Wittingen"],
    intro:
      "Rund um Dedelstorf ist gute Organisation entscheidend. Wir besprechen, welche Einsätze realistisch, sinnvoll und für Pflegebedürftige wie Angehörige zuverlässig planbar sind.",
  },
  {
    name: "Obernholz",
    slug: "obernholz",
    nearby: ["Hankensbüttel", "Sprakensehl", "Steinhorst", "Dedelstorf"],
    intro:
      "In Obernholz geht es häufig um flexible Unterstützung über mehrere kleine Ortsteile hinweg. Wir prüfen Bedarf, Wege und mögliche Einsatzzeiten persönlich.",
  },
  {
    name: "Steinhorst",
    slug: "steinhorst",
    nearby: ["Hankensbüttel", "Dedelstorf", "Obernholz", "Sprakensehl"],
    intro:
      "Für Steinhorst stimmen wir Pflegeleistungen eng mit der häuslichen Situation ab: vom ersten Beratungsgespräch bis zur regelmäßigen Entlastung im Alltag.",
  },
  {
    name: "Sprakensehl",
    slug: "sprakensehl",
    nearby: ["Bokel", "Behren", "Obernholz", "Wittingen"],
    intro:
      "In Sprakensehl und Umgebung ist ambulante Pflege besonders dann hilfreich, wenn Angehörige Entlastung brauchen oder nach einem Krankenhausaufenthalt kurzfristig Unterstützung nötig wird.",
  },
  {
    name: "Schönewörde",
    slug: "schoenewoerde",
    nearby: ["Wahrenholz", "Wesendorf", "Oerrel", "Wittingen"],
    intro:
      "Für Schönewörde verbinden wir persönliche Beratung mit alltagsnaher Pflegeplanung, damit Unterstützung zu Wohnort, Gewohnheiten und Familie passt.",
  },
  {
    name: "Brome",
    slug: "brome",
    nearby: ["Tülau", "Parsau", "Rühen", "Ehra-Lessien"],
    intro:
      "In Brome ist eine klare Abstimmung mit Angehörigen und bestehenden Routinen wichtig. Wir beraten, welche Pflegeleistungen zu Hause Sicherheit und Entlastung schaffen.",
  },
  {
    name: "Tülau",
    slug: "tuelau",
    nearby: ["Brome", "Voitze", "Rühen", "Parsau"],
    intro:
      "Für Tülau prüfen wir gemeinsam, welche Unterstützung im Haushalt, bei der Grundpflege oder bei medizinischen Verordnungen sinnvoll möglich ist.",
  },
  {
    name: "Ehra-Lessien",
    slug: "ehra-lessien",
    nearby: ["Brome", "Boitzenhagen", "Wittingen", "Tülau"],
    intro:
      "In Ehra-Lessien kann ambulante Pflege helfen, vertraute Abläufe zu erhalten und Angehörige durch feste Absprachen spürbar zu entlasten.",
  },
  {
    name: "Rühen",
    slug: "ruehen",
    nearby: ["Brome", "Parsau", "Tülau", "Brechtorf"],
    intro:
      "Für Rühen klären wir im Gespräch, wie Pflegebedarf, ärztliche Verordnungen, Haushaltsunterstützung und Angehörigenorganisation sinnvoll zusammengeführt werden.",
  },
  {
    name: "Parsau",
    slug: "parsau",
    nearby: ["Brome", "Rühen", "Tülau", "Ehra-Lessien"],
    intro:
      "In Parsau steht häufig die Frage im Mittelpunkt, wie Pflege zu Hause verlässlich organisiert werden kann, ohne vertraute Selbstständigkeit vorschnell aufzugeben.",
  },
  {
    name: "Sassenburg",
    slug: "sassenburg",
    nearby: ["Westerbeck", "Dannenbüttel", "Triangel", "Neudorf-Platendorf"],
    intro:
      "In Sassenburg und den Ortsteilen ist eine passende Einsatzplanung wichtig. Wir prüfen im Beratungsgespräch Bedarf, Wege und mögliche Versorgungszeiten.",
  },
  {
    name: "Gifhorn",
    slug: "gifhorn",
    nearby: ["Gamsen", "Kästorf", "Wilsche", "Sassenburg"],
    intro:
      "Für Gifhorn stimmen wir im Einzelfall ab, welche Pflegeleistungen und Einsatzzeiten möglich sind. Wichtig ist eine realistische Planung, die langfristig verlässlich bleibt.",
  },
];

const commonLocationSituations = [
  "ein Pflegegrad wurde bewilligt oder soll beantragt werden",
  "nach einem Krankenhausaufenthalt wird kurzfristig Hilfe benötigt",
  "Angehörige brauchen planbare Entlastung im Alltag",
  "medizinische Maßnahmen sollen sicher zu Hause durchgeführt werden",
  "die Wohnung soll trotz Pflegebedarf vertrauter Lebensmittelpunkt bleiben",
];

const createLocationPage = (area: LocationArea): LandingPage => ({
  kind: "location",
  slug: `ambulante-pflege-${area.slug}`,
  title: `Ambulante Pflege in ${area.name}`,
  seoTitle: `Ambulante Pflege ${area.name} | Positana Pflege Wittingen`,
  description: `Ambulante Pflege in ${area.name} und Umgebung: Grundpflege, Behandlungspflege, Haushaltshilfe und Alltagsbegleitung. Positana Pflege Wittingen berät persönlich.`,
  breadcrumbLabel: `Ambulante Pflege ${area.name}`,
  h1: `Ambulante Pflege in ${area.name}`,
  eyebrow: "Pflege vor Ort",
  lead: `Wenn Pflege zu Hause in ${area.name} nötig wird, unterstützt Positana Pflege Wittingen mit persönlicher Beratung, verlässlicher Organisation und Leistungen, die zum Alltag der Familie passen.`,
  intro: area.intro,
  areaServed: area.name,
  serviceType: "Ambulante Pflege",
  primaryKeyword: `Ambulante Pflege ${area.name}`,
  keywords: [
    `Ambulante Pflege ${area.name}`,
    `Pflegedienst ${area.name}`,
    `Pflege zu Hause ${area.name}`,
    `Grundpflege ${area.name}`,
    `Behandlungspflege ${area.name}`,
    `Haushaltshilfe ${area.name}`,
  ],
  highlights: [`Beratung für ${area.name} und Umgebung`, "Grundpflege und Behandlungspflege", "Entlastung für pflegende Angehörige"],
  sections: [
    {
      title: `Pflege zu Hause in ${area.name}`,
      body: `Wir schauen gemeinsam, welche Unterstützung im Alltag wirklich gebraucht wird: Hilfe bei der Körperpflege, medizinische Behandlungspflege nach ärztlicher Verordnung, Haushaltshilfe, Begleitung oder Entlastung für Angehörige. Dabei geht es nicht um starre Pakete, sondern um einen Pflegeplan, der zur Wohnsituation in ${area.name} passt.`,
      items: [
        "persönliche Einschätzung des Pflegebedarfs",
        "feste Absprachen zu Zeiten, Umfang und Zuständigkeiten",
        "transparente Beratung zu Pflegekasse, Krankenkasse und Eigenanteilen",
      ],
    },
    {
      title: "Leistungen, die den Alltag stabilisieren",
      body:
        "Viele Familien merken zuerst an kleinen Dingen, dass Unterstützung nötig wird: Medikamente werden vergessen, Körperpflege fällt schwerer oder Wege im Haushalt werden unsicher. In solchen Situationen kann ambulante Pflege früh entlasten, ohne die Selbstständigkeit unnötig einzuschränken.",
      items: [
        "Grundpflege, Mobilität und Hilfe beim An- und Auskleiden",
        "Medikamentengabe, Kompressionsstrümpfe, Messungen und Wundversorgung nach Verordnung",
        "hauswirtschaftliche Hilfe, Betreuung und Alltagsbegleitung",
      ],
    },
    {
      title: `Versorgung im Raum ${area.name} planen`,
      body: `Zum Einzugsgebiet gehören je nach Kapazität auch Orte wie ${toTextList(area.nearby)}. Wir prüfen im Gespräch, welche Einsätze sinnvoll und realistisch möglich sind. So entsteht eine Versorgung, die für Pflegebedürftige, Angehörige und Mitarbeitende verlässlich bleibt.`,
    },
  ],
  situations: commonLocationSituations,
  faqs: [
    {
      question: `Kommt Positana Pflege nach ${area.name}?`,
      answer: `Wir versorgen Menschen im Raum Wittingen und im Landkreis Gifhorn. Für ${area.name} prüfen wir im Beratungsgespräch die aktuelle Kapazität, die benötigten Leistungen und die gewünschten Einsatzzeiten.`,
    },
    {
      question: `Welche Pflegeleistungen sind in ${area.name} möglich?`,
      answer:
        "Möglich sind je nach Bedarf Grundpflege, Behandlungspflege auf ärztliche Verordnung, Haushaltshilfe, Alltagsbegleitung, Hausmeisterdienst und Entlastungsleistungen für Angehörige.",
    },
    {
      question: `Wie startet die Pflegeberatung für ${area.name}?`,
      answer:
        "Sie erreichen uns telefonisch oder über das Kontaktformular. Wir klären die Situation, vorhandene Pflegegrade, ärztliche Verordnungen und die nächsten Schritte für eine passende Versorgung.",
    },
  ],
  priority: area.priority ?? "0.72",
});

const SERVICE_PAGE_TEMPLATES: ServicePageTemplate[] = [
  {
    slug: "grundpflege",
    title: "Grundpflege",
    serviceType: "Grundpflege",
    lead: "Grundpflege unterstützt bei Körperpflege, Mobilität, Ernährung und den täglichen Routinen, die zu Hause Sicherheit und Würde geben.",
    intro:
      "Wenn alltägliche Pflegeaufgaben schwerer fallen, hilft eine klar abgestimmte Grundpflege. Wir achten auf Respekt, Ruhe und feste Absprachen, damit Unterstützung nicht fremd wirkt, sondern entlastet.",
    highlights: ["Körperpflege und Mobilität", "Hilfe beim An- und Auskleiden", "Pflegeplan nach Bedarf"],
    sections: [
      {
        title: "Unterstützung bei täglichen Routinen",
        body:
          "Grundpflege umfasst die Hilfen, die den Alltag direkt berühren. Dazu gehören Körperpflege, Ankleiden, Mobilität, Ernährung und Orientierung im Tagesablauf.",
        items: ["Waschen, Duschen und persönliche Hygiene", "Hilfe beim Aufstehen, Gehen und Lagern", "Unterstützung bei Mahlzeiten und Tagesstruktur"],
      },
      {
        title: "Würde und Selbstständigkeit erhalten",
        body:
          "Gute Grundpflege nimmt nicht mehr ab als nötig. Wir schauen, was selbst möglich bleibt, wo Hilfe Sicherheit schafft und wie Angehörige sinnvoll eingebunden werden können.",
      },
      {
        title: "Abrechnung und Pflegegrad klären",
        body:
          "Viele Leistungen der Grundpflege können bei Pflegegrad über Pflegesachleistungen abgerechnet werden. Wir beraten transparent, welche Möglichkeiten bestehen.",
      },
    ],
    situations: [
      "Körperpflege oder Ankleiden fallen zunehmend schwer",
      "Mobilität in der Wohnung wird unsicher",
      "nach Krankheit oder Krankenhausaufenthalt wird Hilfe benötigt",
      "Angehörige können die tägliche Pflege nicht dauerhaft allein leisten",
    ],
    faqs: [
      {
        question: "Was gehört zur Grundpflege?",
        answer:
          "Zur Grundpflege gehören unter anderem Hilfe bei Körperpflege, Mobilität, Ernährung, An- und Auskleiden sowie alltagsnahe pflegerische Unterstützung.",
      },
      {
        question: "Kann Grundpflege über die Pflegekasse abgerechnet werden?",
        answer:
          "Bei vorhandenem Pflegegrad können Pflegesachleistungen genutzt werden. Wir beraten, welcher Umfang möglich ist und wie die Abrechnung organisiert wird.",
      },
    ],
  },
  {
    slug: "behandlungspflege",
    title: "Behandlungspflege",
    serviceType: "Behandlungspflege",
    lead: "Behandlungspflege bringt medizinische Versorgung auf ärztliche Verordnung sicher nach Hause.",
    intro:
      "Wenn Medikamente, Verbände, Messungen oder andere medizinische Maßnahmen regelmäßig nötig sind, sorgt Behandlungspflege für fachgerechte Durchführung und klare Rückmeldung an Angehörige und Arztpraxis.",
    highlights: ["Ärztlich verordnete Pflege", "Medikamente und Injektionen", "Wundversorgung und Messungen"],
    sections: [
      {
        title: "Medizinische Pflege zu Hause",
        body:
          "Behandlungspflege wird durch eine Ärztin oder einen Arzt verordnet und durch Pflegefachkräfte umgesetzt. Ziel ist, medizinische Maßnahmen sicher in den Alltag zu integrieren.",
        items: ["Medikamentengabe und Injektionen", "Wundversorgung und Verbandwechsel", "Blutdruck- und Blutzuckermessung"],
      },
      {
        title: "Sorgfältige Abstimmung",
        body:
          "Wir achten auf klare Dokumentation, feste Absprachen und eine verlässliche Kommunikation, damit Angehörige und behandelnde Praxen den Überblick behalten.",
      },
      {
        title: "Krankenkasse und Verordnung",
        body:
          "Behandlungspflege wird in der Regel über eine ärztliche Verordnung und die Krankenkasse organisiert. Wir unterstützen bei den nächsten Schritten.",
      },
    ],
    situations: [
      "Medikamente sollen regelmäßig und sicher gegeben werden",
      "Wunden oder Verbände müssen fachgerecht versorgt werden",
      "Kompressionsstrümpfe oder Messungen sind verordnet",
      "nach einer Entlassung aus dem Krankenhaus wird medizinische Pflege benötigt",
    ],
    faqs: [
      {
        question: "Was ist Behandlungspflege?",
        answer:
          "Behandlungspflege umfasst medizinische Maßnahmen auf ärztliche Verordnung, zum Beispiel Medikamentengabe, Injektionen, Messungen, Kompressionsversorgung oder Wundversorgung.",
      },
      {
        question: "Wer übernimmt die Kosten der Behandlungspflege?",
        answer:
          "Bei genehmigter ärztlicher Verordnung erfolgt die Abrechnung in der Regel über die Krankenkasse. Wir erklären den Ablauf im Beratungsgespräch.",
      },
    ],
  },
  {
    slug: "haushaltshilfe-alltagsbegleitung",
    title: "Haushaltshilfe und Alltagsbegleitung",
    serviceType: "Haushaltshilfe und Alltagsbegleitung",
    lead: "Haushaltshilfe und Alltagsbegleitung entlasten dort, wo kleine Aufgaben im Alltag plötzlich groß werden.",
    intro:
      "Nicht jeder Unterstützungsbedarf ist medizinisch. Oft geht es um Einkauf, Ordnung, Begleitung, Gespräche und eine verlässliche Person im Alltag.",
    highlights: ["Hilfe im Haushalt", "Begleitung und Betreuung", "Entlastungsbetrag nutzbar"],
    sections: [
      {
        title: "Praktische Hilfe im Alltag",
        body:
          "Hauswirtschaftliche Unterstützung kann dazu beitragen, dass Menschen länger selbstständig zu Hause leben. Wir stimmen ab, welche Aufgaben wirklich entlasten.",
        items: ["Einkauf, Botengänge und einfache Haushaltsaufgaben", "Begleitung zu Terminen oder Spaziergängen", "Betreuung, Aktivierung und Orientierung im Alltag"],
      },
      {
        title: "Entlastung für Angehörige",
        body:
          "Wenn Angehörige Arbeit, Familie und Pflege vereinbaren müssen, schaffen feste Unterstützungszeiten Planbarkeit. Das schützt vor Überlastung und gibt mehr Ruhe in der Beziehung.",
      },
      {
        title: "Finanzierung über Entlastungsleistungen",
        body:
          "Bei Pflegegrad kann der Entlastungsbetrag für anerkannte Angebote genutzt werden. Wir beraten, welche Leistungen passend sind und wie die Abrechnung funktioniert.",
      },
    ],
    situations: [
      "Haushalt und Einkauf werden zu viel",
      "Angehörige benötigen regelmäßige Entlastung",
      "Demenz oder Unsicherheit erfordert Begleitung",
      "der Entlastungsbetrag soll sinnvoll genutzt werden",
    ],
    faqs: [
      {
        question: "Kann der Entlastungsbetrag genutzt werden?",
        answer:
          "Bei Pflegegrad kann der monatliche Entlastungsbetrag für anerkannte Entlastungsleistungen eingesetzt werden. Wir prüfen gemeinsam, was möglich ist.",
      },
      {
        question: "Ist Haushaltshilfe auch ohne Pflegegrad möglich?",
        answer:
          "Ja, Unterstützung kann auch privat vereinbart werden. Mit Pflegegrad bestehen zusätzliche Finanzierungsmöglichkeiten.",
      },
    ],
  },
  {
    slug: "verhinderungspflege",
    title: "Verhinderungspflege",
    serviceType: "Verhinderungspflege",
    lead: "Verhinderungspflege springt ein, wenn pflegende Angehörige Urlaub, Termine oder einfach eine Auszeit brauchen.",
    intro:
      "Pflege zu Hause funktioniert oft durch Angehörige. Damit diese Unterstützung langfristig tragfähig bleibt, braucht es planbare Vertretung und verlässliche Entlastung.",
    highlights: ["Vertretung für Angehörige", "Planbare Auszeiten", "Beratung zur Kostenübernahme"],
    sections: [
      {
        title: "Entlastung, wenn Angehörige ausfallen",
        body:
          "Verhinderungspflege kann genutzt werden, wenn die private Pflegeperson vorübergehend verhindert ist. Wir besprechen, welcher Umfang gebraucht wird und wie Einsätze geplant werden können.",
        items: ["Urlaub, Krankheit oder Termine der Pflegeperson", "stundenweise Entlastung im Alltag", "Unterstützung bei Grundpflege, Betreuung und Haushalt"],
      },
      {
        title: "Planung ohne Druck",
        body:
          "Je früher Verhinderungspflege geplant wird, desto besser lassen sich Zeiten, Bedarf und Kapazitäten abstimmen. Auch kurzfristige Situationen prüfen wir persönlich.",
      },
      {
        title: "Anspruch und Abrechnung klären",
        body:
          "Die Voraussetzungen hängen unter anderem vom Pflegegrad und der bisherigen Pflege ab. Wir helfen, die Möglichkeiten mit der Pflegekasse zu sortieren.",
      },
    ],
    situations: [
      "pflegende Angehörige brauchen Urlaub oder Erholung",
      "Termine, Krankheit oder Arbeit verhindern die private Pflege",
      "stundenweise Entlastung soll regelmäßig möglich sein",
      "eine vertraute Versorgung soll zu Hause weiterlaufen",
    ],
    faqs: [
      {
        question: "Wann kann Verhinderungspflege genutzt werden?",
        answer:
          "Verhinderungspflege kommt infrage, wenn eine private Pflegeperson vorübergehend verhindert ist. Die genauen Voraussetzungen klären wir gemeinsam mit Blick auf Pflegegrad und Pflegekasse.",
      },
      {
        question: "Ist Verhinderungspflege auch stundenweise möglich?",
        answer:
          "Ja, häufig wird Verhinderungspflege stundenweise genutzt, damit Angehörige Termine wahrnehmen oder regelmäßige Pausen einplanen können.",
      },
    ],
  },
  {
    slug: "pflegeberatung-pflegegrad",
    title: "Pflegeberatung und Pflegegrad",
    serviceType: "Pflegeberatung",
    lead: "Pflegeberatung hilft, Pflegegrad, Leistungen, Abrechnung und nächste Schritte verständlich zu sortieren.",
    intro:
      "Wenn Pflegebedarf neu entsteht, tauchen viele Fragen gleichzeitig auf. Wir helfen, die Situation einzuordnen und eine Versorgung zu planen, die fachlich und finanziell nachvollziehbar ist.",
    highlights: ["Pflegegrad verstehen", "Leistungen sortieren", "Nächste Schritte planen"],
    sections: [
      {
        title: "Orientierung am Anfang",
        body:
          "Wir besprechen die aktuelle Situation, vorhandene Einschränkungen, ärztliche Unterlagen, Angehörigenrolle und mögliche Leistungen. So entsteht ein klarer erster Plan.",
        items: ["Einschätzung des Unterstützungsbedarfs", "Vorbereitung auf Pflegegrad und Begutachtung", "Beratung zu Pflegekasse, Krankenkasse und Eigenanteilen"],
      },
      {
        title: "Leistungen passend kombinieren",
        body:
          "Grundpflege, Behandlungspflege, Haushaltshilfe, Entlastungsbetrag und Verhinderungspflege greifen je nach Situation ineinander. Wir erklären, was wofür gedacht ist.",
      },
      {
        title: "Sicherheit für Angehörige",
        body:
          "Angehörige müssen nicht alles allein entscheiden. Ein Beratungsgespräch schafft Überblick und hilft, realistische Unterstützung zu organisieren.",
      },
    ],
    situations: [
      "ein Pflegegrad soll beantragt oder neu bewertet werden",
      "nach einer Diagnose ist unklar, welche Hilfe gebraucht wird",
      "Angehörige möchten Pflege und Beruf besser vereinbaren",
      "Kosten, Kassenleistungen und Eigenanteile sollen transparent werden",
    ],
    faqs: [
      {
        question: "Hilft Positana Pflege beim Pflegegrad?",
        answer:
          "Wir beraten, welche Informationen wichtig sind, wie der Bedarf beschrieben werden kann und welche Leistungen nach Bewilligung eines Pflegegrads infrage kommen.",
      },
      {
        question: "Ist eine erste Pflegeberatung unverbindlich?",
        answer:
          "Ja, im ersten Gespräch sortieren wir die Situation und erklären mögliche nächste Schritte. Daraus entsteht noch keine automatische Verpflichtung.",
      },
    ],
  },
  {
    slug: "hausmeisterdienst",
    title: "Hausmeisterdienst",
    serviceType: "Hausmeisterdienst",
    lead: "Der Hausmeisterdienst entlastet bei Aufgaben rund um Haus, Garten und Winterdienst, die im Alter oder bei Pflegebedarf schwerer fallen.",
    intro:
      "Ein sicheres Zuhause braucht manchmal mehr als Pflege im engeren Sinn. Wenn Garten, kleine Reparaturen oder Wege im Winter zur Belastung werden, kann praktische Hilfe viel Ruhe schaffen.",
    highlights: ["Garten und Winterdienst", "Kleine Reparaturen", "Sicheres Wohnumfeld"],
    sections: [
      {
        title: "Hilfe rund ums Zuhause",
        body:
          "Wir unterstützen bei praktischen Aufgaben, die körperlich anstrengend sind oder im Alltag liegen bleiben. Ziel ist ein gepflegtes und möglichst sicheres Wohnumfeld.",
        items: ["Gartenpflege, Rasen und Laub", "Winterdienst und Wege freihalten", "kleine Reparaturen, Möbel umstellen und Entrümpelung"],
      },
      {
        title: "Entlastung für Seniorinnen und Senioren",
        body:
          "Viele Menschen möchten zu Hause wohnen bleiben, obwohl Haus und Grundstück zunehmend Arbeit machen. Der Hausmeisterdienst kann dabei helfen, diese Belastung zu reduzieren.",
      },
      {
        title: "Mit Pflegeleistungen kombinierbar",
        body:
          "Hausmeisterdienst, Haushaltshilfe und Pflegeleistungen können je nach Bedarf zusammen gedacht werden. Wir beraten, welche Unterstützung sinnvoll ist.",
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
        question: "Kann der Hausmeisterdienst mit Pflege kombiniert werden?",
        answer:
          "Ja, wir stimmen praktische Unterstützung und pflegerische Leistungen so ab, dass sie zur häuslichen Situation passen.",
      },
    ],
    priority: "0.74",
  },
];

const createServicePage = (service: ServicePageTemplate): LandingPage => ({
  kind: "service",
  slug: `${service.slug}-wittingen`,
  title: `${service.title} in Wittingen`,
  seoTitle: `${service.title} Wittingen | Positana Pflege Wittingen`,
  description: `${service.title} in Wittingen und Umgebung: Positana Pflege Wittingen berät persönlich zu Bedarf, Leistungen, Abrechnung und Entlastung im Alltag.`,
  breadcrumbLabel: `${service.title} Wittingen`,
  h1: `${service.title} in Wittingen`,
  eyebrow: "Pflegeleistung",
  lead: service.lead,
  intro: service.intro,
  areaServed: "Wittingen und Umgebung",
  serviceType: service.serviceType,
  primaryKeyword: `${service.title} Wittingen`,
  keywords: [
    `${service.title} Wittingen`,
    `${service.serviceType} Wittingen`,
    `Pflegedienst Wittingen ${service.title}`,
    "Ambulante Pflege Wittingen",
    "Positana Pflege Wittingen",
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

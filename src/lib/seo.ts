import type { BlogPost, JobListing } from "@/lib/supabase-schema";
import { LANDING_PAGES, LOCATION_LANDING_PAGES, type LandingPage } from "@/lib/landing-pages";

export const SITE_URL = "https://positana-haushaltshilfe-wittingen.de";
export const SITE_NAME = "Positana Haushaltshilfe Wittingen";
export const SITE_SHORT_NAME = "Positana Haushaltshilfe";
export const SITE_LANGUAGE = "de-DE";
export const SITE_LOCALE = "de_DE";
export const SITE_LAST_UPDATED = "2026-06-24";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const CONTACT = {
  phoneDisplay: "05831 7978",
  phoneHref: "tel:058317978",
  phoneE164: "+4958317978",
  email: "info@wl-pflege.de",
  streetAddress: "Lange Straße 48",
  postalCode: "29378",
  locality: "Wittingen",
  region: "Niedersachsen",
  country: "DE",
};

export const GEO = {
  region: "DE-NI",
  placename: "Wittingen, Niedersachsen",
  position: "52.7264;10.7368",
};

export const SERVICE_AREAS = LOCATION_LANDING_PAGES.map((page) => page.areaServed);

export const SERVICES = [
  {
    name: "Haushaltshilfe",
    description: "Hauswirtschaftliche Unterstützung, Reinigung, Wäschepflege, Einkaufshilfe und Entlastung im Alltag.",
  },
  {
    name: "Alltagsbegleitung",
    description: "Begleitung, Betreuung, Gespräche, Spaziergänge und praktische Hilfe für Seniorinnen, Senioren und Angehörige.",
  },
  {
    name: "Fahrdienste",
    description: "Begleitung und Fahrten zu Arztterminen, Einkäufen, Therapien, Besuchen und wichtigen Wegen.",
  },
  {
    name: "Hausmeisterdienst",
    description: "Unterstützung bei Gartenpflege, Winterdienst, kleinen Reparaturen und weiteren Aufgaben rund ums Zuhause.",
  },
  {
    name: "Seniorenbetreuung",
    description: "Einfühlsame Betreuung und Unterstützung im Alltag für ältere Menschen.",
  },
];

export const ROUTE_LABELS: Record<string, string> = {
  "leistungen": "Leistungen",
  "ueber-uns": "Über uns",
  "ablauf": "Ablauf",
  "abrechnung": "Abrechnung",
  "faq": "FAQ",
  "ratgeber": "Ratgeber",
  "haushaltshilfe": "Haushaltshilfe vor Ort",
  "kontakt": "Kontakt",
  "karriere": "Karriere",
  "impressum": "Impressum",
  "datenschutz": "Datenschutz",
  "admin": "Admin",
  "login": "Login",
  "blog": "Blog",
  "jobs": "Stellen",
  "messages": "Kontaktanfragen",
  "applications": "Bewerbungen",
};

export const PUBLIC_SEO_ROUTES = [
  {
    path: "/",
    label: "Startseite",
    title: "Haushaltshilfe, Alltagsbegleitung & Fahrdienste",
    description:
      "Haushaltshilfe, Alltagsbegleitung, Fahrdienste und Hausmeisterdienst in Wittingen. Seit 1993.",
    changefreq: "weekly",
    priority: "1.0",
  },
  {
    path: "/leistungen",
    label: "Leistungen",
    title: "Leistungen",
    description:
      "Haushaltshilfe, Alltagsbegleitung, Fahrdienste und Hausmeisterdienst in Wittingen und Umgebung.",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/ueber-uns",
    label: "Über uns",
    title: "Über uns",
    description:
      "Positana Haushaltshilfe begleitet Seniorinnen und Senioren in Wittingen seit 1993 mit Alltagshilfe, Begleitung und festen Bezugspersonen.",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/ablauf",
    label: "Ablauf",
    title: "So läuft es ab",
    description:
      "Von kostenloser Beratung über individuelles Angebot bis zum Start der Unterstützung: So beginnt Haushaltshilfe mit Positana Haushaltshilfe Wittingen.",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/abrechnung",
    label: "Abrechnung",
    title: "Abrechnung & Kosten",
    description:
      "Haushaltshilfe über den Entlastungsbetrag abrechnen: Positana Haushaltshilfe Wittingen berät zu Pflegekasse, Kosten und direkter Abrechnung.",
    changefreq: "monthly",
    priority: "0.75",
  },
  {
    path: "/faq",
    label: "FAQ",
    title: "FAQ zu Haushaltshilfe in Wittingen",
    description:
      "Antworten auf häufige Fragen zu Haushaltshilfe, Pflegegrad, Entlastungsbetrag und Kosten in Wittingen.",
    changefreq: "monthly",
    priority: "0.65",
  },
  {
    path: "/ratgeber",
    label: "Ratgeber",
    title: "Ratgeber",
    description:
      "Ratgeberwissen zu Haushaltshilfe, Entlastung, Alltag im Alter und Organisation der Unterstützung in Wittingen.",
    changefreq: "weekly",
    priority: "0.7",
  },
  {
    path: "/kontakt",
    label: "Kontakt",
    title: "Kontakt",
    description:
      "Kostenlose Beratung in Wittingen anfragen: Positana Haushaltshilfe telefonisch unter 05831 7978, per E-Mail oder Kontaktformular erreichen.",
    changefreq: "monthly",
    priority: "0.85",
  },
  {
    path: "/karriere",
    label: "Karriere",
    title: "Karriere",
    description:
      "Jobs bei Positana Haushaltshilfe Wittingen: Stellen für Haushaltshilfen, Alltagsbegleiterinnen, Alltagsbegleiter und Fahrerinnen und Fahrer.",
    changefreq: "weekly",
    priority: "0.65",
  },
  ...LANDING_PAGES.map((page) => ({
    path: `/haushaltshilfe/${page.slug}`,
    label: page.breadcrumbLabel,
    title: page.seoTitle,
    description: page.description,
    changefreq: "monthly",
    priority: page.priority,
  })),
] as const;

export const absoluteUrl = (pathOrUrl = "/") => {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }

  return new URL(pathOrUrl, SITE_URL).toString();
};

export const normalizePath = (pathname: string) => {
  if (!pathname || pathname === "/") {
    return "/";
  }

  return pathname.replace(/\/$/, "");
};

export const getRouteByPath = (path: string) => PUBLIC_SEO_ROUTES.find((route) => route.path === normalizePath(path));

const blogImageUrl = (post: BlogPost, fallback = "/og-image.jpg") => absoluteUrl(post.cover_image_url || fallback);

export const serviceAreaJsonLd = SERVICE_AREAS.map((name) => ({
  "@type": "City",
  name,
}));

export const addressJsonLd = {
  "@type": "PostalAddress",
  streetAddress: CONTACT.streetAddress,
  postalCode: CONTACT.postalCode,
  addressLocality: CONTACT.locality,
  addressRegion: CONTACT.region,
  addressCountry: CONTACT.country,
};

export const organizationJsonLd = (imageUrl = absoluteUrl("/og-image.jpg")) => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  legalName: "Häusliche Krankenpflegedienst Meike Wertig-Lietz GmbH",
  alternateName: SITE_SHORT_NAME,
  description:
    "Haushaltshilfe in Wittingen: Haushaltshilfe, Alltagsbegleitung, Fahrdienste und Hausmeisterdienst. Seit 1993.",
  url: SITE_URL,
  logo: absoluteUrl("/favicon.svg"),
  image: imageUrl,
  telephone: CONTACT.phoneE164,
  email: CONTACT.email,
  priceRange: "$$",
  address: addressJsonLd,
  areaServed: serviceAreaJsonLd,
  foundingDate: "1993",
  openingHours: "Mo-Fr 08:00-14:00",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "14:00",
    },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: CONTACT.phoneE164,
      email: CONTACT.email,
      contactType: "customer service",
      areaServed: "DE-NI",
      availableLanguage: ["de"],
    },
  ],
  knowsAbout: [
    "Haushaltshilfe",
    "Alltagsbegleitung",
    "Fahrdienste",
    "Hausmeisterdienst",
    "Pflegegrad",
    "Entlastungsbetrag",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Haushaltshilfe- und Betreuungsleistungen",
    itemListElement: SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.description,
        provider: {
          "@id": ORGANIZATION_ID,
        },
        areaServed: serviceAreaJsonLd,
      },
    })),
  },
});

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  alternateName: SITE_SHORT_NAME,
  url: SITE_URL,
  inLanguage: SITE_LANGUAGE,
  publisher: {
    "@id": ORGANIZATION_ID,
  },
};

export const serviceCatalogJsonLd = (canonicalUrl: string) => ({
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  "@id": `${canonicalUrl}#services`,
  name: "Leistungen von Positana Haushaltshilfe Wittingen",
  description: "Haushaltshilfe, Alltagsbegleitung, Fahrdienste und praktische Unterstützung in Wittingen und Umgebung.",
  itemListElement: SERVICES.map((service, index) => ({
    "@type": "Offer",
    position: index + 1,
    itemOffered: {
      "@type": "Service",
      name: service.name,
      description: service.description,
      provider: {
        "@id": ORGANIZATION_ID,
      },
      areaServed: serviceAreaJsonLd,
      serviceType: service.name,
    },
  })),
});

export const careProcessJsonLd = (canonicalUrl: string) => ({
  "@context": "https://schema.org",
  "@type": "HowTo",
  "@id": `${canonicalUrl}#haushaltshilfe-ablauf`,
  name: "So startet die Haushaltshilfe durch Positana Haushaltshilfe Wittingen",
  description: "In drei Schritten von der kostenlosen Beratung bis zum Start der persönlichen Unterstützung.",
  totalTime: "P3D",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Kostenlose Beratung",
      text: "Persönliches Gespräch zur Situation, zu Pflegegrad, Entlastungsbetrag, Abrechnung und Entlastungsmöglichkeiten.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Angebotserstellung",
      text: "Individuelles Angebot mit transparent dargestellten Leistungen und ersten Terminen.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Start der Unterstützung",
      text: "Die persönliche Haushalts- oder Betreuungskraft stellt sich vor und die Unterstützung beginnt.",
    },
  ],
});

const landingAreaServedJsonLd = (page: LandingPage) =>
  page.kind === "location"
    ? [
        {
          "@type": "City",
          name: page.areaServed,
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: "Landkreis Gifhorn",
          },
        },
      ]
    : serviceAreaJsonLd;

export const landingPageJsonLd = (page: LandingPage, canonicalUrl: string) => [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl}#service`,
    name: page.title,
    alternateName: page.primaryKeyword,
    description: page.description,
    url: canonicalUrl,
    serviceType: page.serviceType,
    provider: {
      "@id": ORGANIZATION_ID,
    },
    areaServed: landingAreaServedJsonLd(page),
    audience: {
      "@type": "Audience",
      audienceType: "Seniorinnen, Senioren, Menschen mit Pflegegrad und Angehörige",
    },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: absoluteUrl("/kontakt"),
      servicePhone: {
        "@type": "ContactPoint",
        telephone: CONTACT.phoneE164,
        contactType: "customer service",
        availableLanguage: ["de"],
      },
    },
    termsOfService: absoluteUrl("/leistungen"),
    keywords: page.keywords,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#faq`,
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  },
];

export const blogCollectionJsonLd = (posts: BlogPost[], canonicalUrl: string) => ({
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${canonicalUrl}#blog`,
  name: "Ratgeber",
  description: "Ratgeberwissen von Positana Haushaltshilfe zu Haushaltshilfe, Alltag im Alter und Entlastung in Wittingen.",
  url: canonicalUrl,
  inLanguage: SITE_LANGUAGE,
  publisher: {
    "@id": ORGANIZATION_ID,
  },
  blogPost: posts.slice(0, 20).map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt || post.title,
    url: absoluteUrl(`/ratgeber/${post.slug}`),
    image: [blogImageUrl(post)],
    datePublished: post.published_at,
    dateModified: post.updated_at || post.published_at,
    author: blogAuthorJsonLd(post.author_name),
  })),
});

const blogAuthorJsonLd = (authorName?: string | null) => {
  const name = authorName?.trim() || SITE_SHORT_NAME;
  const isOrganization = name.toLowerCase().includes("positana");

  return isOrganization
    ? {
        "@type": "Organization",
        name,
        url: SITE_URL,
      }
    : {
        "@type": "Person",
        name,
      };
};

const wordCount = (markdown?: string | null) => {
  if (!markdown) {
    return undefined;
  }

  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/\[[^\]]+\]\([^)]+\)/g, " ")
    .replace(/[#>*_\-[\]().,;:!?/\\|]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return words.length || undefined;
};

export const blogPostJsonLd = (post: BlogPost, canonicalUrl: string, imageUrl = absoluteUrl("/og-image.jpg")) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": `${canonicalUrl}#article`,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `${canonicalUrl}#webpage`,
  },
  headline: post.title,
  description: post.excerpt || post.title,
  image: [blogImageUrl(post, imageUrl)],
  datePublished: post.published_at,
  dateModified: post.updated_at || post.published_at,
  author: blogAuthorJsonLd(post.author_name),
  publisher: {
    "@id": ORGANIZATION_ID,
  },
  inLanguage: SITE_LANGUAGE,
  articleSection: post.category || "Haushaltshilfe-Ratgeber",
  keywords: [post.category, "Haushaltshilfe Wittingen", "Alltagsbegleitung", "Seniorenbetreuung"].filter(Boolean),
  ...(post.cover_image_alt ? { thumbnailUrl: blogImageUrl(post, imageUrl) } : {}),
  ...(post.reading_time_minutes ? { timeRequired: `PT${post.reading_time_minutes}M` } : {}),
  ...(wordCount(post.content) ? { wordCount: wordCount(post.content) } : {}),
});

const normalizeEmploymentType = (employmentType: string) => {
  const value = employmentType.toLowerCase();

  if (value.includes("voll")) {
    return "FULL_TIME";
  }

  if (value.includes("teil")) {
    return "PART_TIME";
  }

  if (value.includes("mini") || value.includes("520") || value.includes("538")) {
    return "OTHER";
  }

  return "OTHER";
};

export const jobPostingJsonLd = (job: JobListing) => ({
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: job.title,
  description: job.description || `${job.title} bei Positana Haushaltshilfe Wittingen.`,
  datePosted: job.created_at,
  employmentType: normalizeEmploymentType(job.employment_type || ""),
  hiringOrganization: {
    "@id": ORGANIZATION_ID,
  },
  jobLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: job.location || "Wittingen",
      addressRegion: CONTACT.region,
      addressCountry: CONTACT.country,
    },
  },
  applicantLocationRequirements: {
    "@type": "Country",
    name: "Deutschland",
  },
  directApply: true,
});

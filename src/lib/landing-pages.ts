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

export const LOCATION_LANDING_PAGES: LandingPage[] = [];
export const SERVICE_LANDING_PAGES: LandingPage[] = [];
export const LANDING_PAGES: LandingPage[] = [];

export const getLandingPageBySlug = (slug: string) => LANDING_PAGES.find((page) => page.slug === slug) ?? null;

export const getRelatedLandingPages = (page: LandingPage, limit = 6) =>
  LANDING_PAGES.filter((item) => item.slug !== page.slug).slice(0, limit);

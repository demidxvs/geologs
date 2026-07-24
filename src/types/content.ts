export const locales = ["lv", "ru", "en"] as const;
export type Locale = (typeof locales)[number];

export type ServiceTone = "earth" | "water" | "energy";

export type Service = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  tone: ServiceTone;
  detail?: boolean;
};

export type Project = {
  id: string;
  slug: string;
  category: string;
  title: string;
  location: string;
  summary: string;
  status: string;
};

export type Faq = { question: string; answer: string };

export type SiteContent = {
  locale: Locale;
  language: string;
  nav: {
    home: string;
    services: string;
    geology: string;
    water: string;
    geothermal: string;
    projects: string;
    about: string;
    contacts: string;
  };
  paths: {
    services: string;
    projects: string;
    about: string;
    contacts: string;
    costs: string;
    faq: string;
    privacy: string;
  };
  common: {
    quote: string;
    consultation: string;
    allServices: string;
    learnMore: string;
    call: string;
    whatsapp: string;
    menu: string;
    close: string;
  };
  hero: { eyebrow: string; title: string; lead: string; imageNote: string };
  directions: { eyebrow: string; title: string; lead: string };
  services: Service[];
  benefits: { title: string; text: string }[];
  process: { title: string; text: string }[];
  projects: Project[];
  faq: Faq[];
  contact: {
    title: string;
    lead: string;
    phone: string;
    email: string;
    address: string;
    verification: string;
    hours: string;
  };
  form: {
    title: string;
    lead: string;
    name: string;
    phone: string;
    email: string;
    location: string;
    service: string;
    object: string;
    description: string;
    timeline: string;
    consent: string;
    submit: string;
    success: string;
    error: string;
    required: string;
    privacy: string;
  };
  footer: { summary: string; verify: string; rights: string };
};

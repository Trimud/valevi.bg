import type { Locale } from "./content";

type Company = Readonly<{
  legalName: string;
  eik: string;
  url: string;
  phone: string | null;
  email: string | null;
  street: Readonly<Record<Locale, string>> | null;
  city: Readonly<Record<Locale, string>>;
  hours: Readonly<Record<Locale, string>> | null;
}>;

// Fill in the nulls before launch, e.g. phone: "+359 2 000 0000".
// Missing details show as highlighted placeholders on the page.
export const company: Company = {
  legalName: "Вълеви Акаунтинг ЕООД",
  eik: "208972266",
  url: "https://valevi.bg",
  phone: null,
  email: null,
  street: null,
  city: { bg: "София", en: "Sofia" },
  hours: null,
};

/** Search engines are kept out until every contact detail is real. */
export const isReady = Object.values(company).every(Boolean);

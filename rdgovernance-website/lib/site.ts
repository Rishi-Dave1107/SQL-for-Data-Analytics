/**
 * Site-wide constants. Single source of truth for identity, navigation and
 * taxonomy. Components must import from here instead of hardcoding strings.
 */

export const SITE = {
  name: "RD Governance",
  domain: "rdgovernance.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rdgovernance.com",
  tagline: "Data Governance. AI Governance. By Design.",
  description:
    "Rishi Dave is a senior data governance and AI governance consultant helping organizations turn governed data into trusted decisions.",
  email: "hello@rdgovernance.com",
  author: {
    name: "Rishi Dave",
    shortName: "RD",
    role: "Senior Data Governance & AI Governance Consultant",
  },
} as const;

export const NAV_LINKS = [
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const CATEGORIES = [
  "Data Governance",
  "Data Strategy",
  "Data Quality",
  "Data Privacy",
  "Metadata & Cataloging",
  "AI Governance",
] as const;

export type Category = (typeof CATEGORIES)[number];

/**
 * Topics offered on the inquiry form. Extends the practice areas with
 * cross-cutting engagement types that are not article categories.
 * "Data & AI Risk" spans data risk management (DCAM, BCBS 239), data
 * quality risk, and AI risk management (NIST AI RMF, EU AI Act, MRM).
 */
export const INQUIRY_TOPICS = [...CATEGORIES, "Data & AI Risk"] as const;

export const CREDENTIALS = [
  {
    code: "CDMP",
    name: "Certified Data Management Professional",
    issuer: "DAMA International",
  },
  {
    code: "CBAP",
    name: "Certified Business Analysis Professional",
    issuer: "IIBA",
  },
  {
    code: "Collibra Expert Level III",
    name: "Collibra Expert Level III",
    issuer: "Collibra",
  },
  {
    code: "SC-5003",
    name: "Microsoft Purview (SC-5003)",
    issuer: "Microsoft",
  },
  {
    code: "IDQ Expert III",
    name: "Informatica Data Quality Expert III",
    issuer: "Informatica",
  },
  {
    code: "Ataccama ONE",
    name: "Ataccama ONE Certified",
    issuer: "Ataccama",
  },
  {
    code: "PSPO",
    name: "Professional Scrum Product Owner (PSPO)",
    issuer: "Scrum.org",
  },
  {
    code: "MBA",
    name: "Master of Business Administration",
    issuer: "Hult International Business School",
  },
] as const;

export const SECTORS = [
  "Government & Justice",
  "Banking",
  "Insurance",
  "Health",
  "Energy & Chemicals",
  "Trade Finance",
] as const;

export const REGIONS = ["Canada", "US", "UAE", "India"] as const;

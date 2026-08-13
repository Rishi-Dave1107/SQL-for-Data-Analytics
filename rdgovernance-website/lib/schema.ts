import { SITE, CREDENTIALS, REGIONS } from "./site";

/**
 * JSON-LD structured data for SEO. Rendered once in the root layout.
 */

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE.url}/#person`,
    name: SITE.author.name,
    alternateName: SITE.author.shortName,
    jobTitle: SITE.author.role,
    email: `mailto:${SITE.email}`,
    url: SITE.url,
    knowsAbout: [
      "Data Governance",
      "AI Governance",
      "Data Strategy",
      "Data Quality",
      "Data Privacy",
      "Metadata Management",
      "Data Cataloging",
    ],
    hasCredential: CREDENTIALS.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.name,
      recognizedBy: { "@type": "Organization", name: c.issuer },
    })),
  };
}

export function professionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE.url}/#service`,
    name: SITE.name,
    slogan: SITE.tagline,
    description: SITE.description,
    url: SITE.url,
    email: SITE.email,
    founder: { "@id": `${SITE.url}/#person` },
    areaServed: REGIONS.map((name) => ({ "@type": "Country", name })),
    serviceType: [
      "Data Governance Consulting",
      "AI Governance Consulting",
      "Data Strategy Consulting",
      "Data Quality Consulting",
      "Data Privacy Consulting",
      "Metadata and Cataloging Consulting",
    ],
  };
}

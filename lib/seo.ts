import { SITE_URL, site } from "@/lib/site";
import { dict } from "@/lib/i18n";

// Structured-data graph (schema.org). Built from the English content so it stays
// in sync with the page. Emitted once in the document head for rich results:
// EducationalOrganization + Person + the course catalogue + an FAQPage.
export function buildJsonLd() {
  const en = dict.en;
  const orgId = `${SITE_URL}/#org`;
  const personId = `${SITE_URL}/#shamim`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["EducationalOrganization", "LocalBusiness"],
        "@id": orgId,
        name: site.name,
        alternateName: "IELTS with Shamim Esfandiyar",
        url: SITE_URL,
        description:
          "English and IELTS coaching by Shamim Esfandiyar — IELTS preparation, general English (A1–C2), courses for kids and teens, and private lessons, taught bilingually in English and Persian.",
        image: `${SITE_URL}/og.jpg`,
        logo: `${SITE_URL}/icon.png`,
        sameAs: [site.instagramUrl],
        founder: { "@id": personId },
        employee: { "@id": personId },
        knowsLanguage: ["en", "fa"],
        areaServed: { "@type": "Place", name: "Worldwide (online)" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Courses",
          itemListElement: en.courses.items.map((c) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Course",
              name: c.title,
              description: c.body,
              provider: { "@id": orgId },
            },
          })),
        },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.teacher,
        jobTitle: "English and IELTS teacher",
        worksFor: { "@id": orgId },
        url: SITE_URL,
        image: `${SITE_URL}/portrait.jpg`,
        sameAs: [site.instagramUrl],
        knowsAbout: [
          "IELTS preparation",
          "IELTS Listening",
          "IELTS Reading",
          "IELTS Writing",
          "IELTS Speaking",
          "English as a foreign language",
          "English grammar",
          "English vocabulary",
        ],
        knowsLanguage: ["en", "fa"],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: en.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: site.name,
        publisher: { "@id": orgId },
        inLanguage: ["en", "fa"],
      },
    ],
  };
}

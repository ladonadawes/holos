import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "../_lib/site";
import { CONTACT_EMAIL } from "./links";

const credentials = [
  "Certified Grief Educator, David Kessler, Grief.com",
  "Certified Grief Coach, David Kessler and Nancy Levin, Grief.com",
  "End-of-life Doula Certification, Douglas College",
  "End-of-life Doula Certification, Home Hospice Association",
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  alternateName: "Holos",
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  email: CONTACT_EMAIL,
  image: `${SITE_URL}/opengraph-image.png`,
  logo: `${SITE_URL}/apple-icon.png`,
  areaServed: { "@type": "Place", name: "Greater Toronto Area, Ontario, Canada" },
  serviceType: ["Grief coaching", "Grief education", "Companionship", "Grief workshops"],
  founder: {
    "@type": "Person",
    name: "Ladona Dawes",
    jobTitle: "Certified Grief Coach and Grief Educator, End-of-life Doula",
    hasCredential: credentials.map((name) => ({
      "@type": "EducationalOccupationalCredential",
      name,
    })),
  },
  potentialAction: {
    "@type": "ReserveAction",
    name: "Book a first conversation",
    target: `${SITE_URL}/discovery`,
  },
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}

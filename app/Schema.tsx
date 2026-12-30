import {
  description,
  faq,
  site,
  title,
  serviceGroups,
  phone,
} from "@/lib/content";
export function Schema() {
  const organization = { "@id": site + "/#organization" };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        ...organization,
        name: "Skovento",
        url: site + "/",
        telephone: phone,
        description,
        logo: site + "/icon-512.png",
        image: site + "/social.png",
        areaServed: ["Ahmedabad", "Gujarat", "India"],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Ahmedabad",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Skovento services",
          itemListElement: serviceGroups.flatMap((group) =>
            group.items.map(([name, description]) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name,
                description,
                url: site + "/#" + group.id,
                provider: organization,
              },
            })),
          ),
        },
      },
      {
        "@type": "WebSite",
        "@id": site + "/#website",
        name: "Skovento",
        url: site + "/",
        publisher: organization,
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": site + "/#page",
        name: title,
        description,
        url: site + "/",
        isPartOf: { "@id": site + "/#website" },
        about: organization,
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        "@id": site + "/#faq",
        isPartOf: { "@id": site + "/#page" },
        mainEntity: faq.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

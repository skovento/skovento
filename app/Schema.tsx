import {
  description,
  faq,
  site,
  title,
  serviceGroups,
  phone,
  email,
} from "@/lib/content";
import { plain } from "./Rich";

const organization = { "@id": site + "/#organization" };
const address = {
  "@type": "PostalAddress",
  addressLocality: "Ahmedabad",
  addressRegion: "Gujarat",
  addressCountry: "IN",
};

function Graph({ items }: { items: object[] }) {
  const data = { "@context": "https://schema.org", "@graph": items };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function questions(url: string, items: readonly (readonly string[])[]) {
  return {
    "@type": "FAQPage",
    "@id": url + "#faq",
    isPartOf: { "@id": url + "#page" },
    mainEntity: items.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text: plain(text) },
    })),
  };
}

/** Page, breadcrumb and optional service and FAQ data for the inner pages. */
export function PageSchema({
  path,
  name,
  title,
  description,
  type = "WebPage",
  parent,
  service = false,
  faq,
}: {
  path: string;
  name: string;
  title: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  parent?: { path: string; name: string };
  service?: boolean;
  faq?: readonly (readonly string[])[];
}) {
  const url = site + path;
  const trail = [
    { path: "/", name: "Home" },
    ...(parent ? [parent] : []),
    { path, name },
  ];
  const items: object[] = [
    {
      "@type": "ProfessionalService",
      ...organization,
      name: "Skovento",
      url: site + "/",
      telephone: phone,
      email,
      image: site + "/social.png",
      address,
    },
    {
      "@type": type,
      "@id": url + "#page",
      name: title,
      description,
      url,
      isPartOf: { "@id": site + "/#website" },
      about: service ? { "@id": url + "#service" } : organization,
      breadcrumb: { "@id": url + "#breadcrumb" },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id": url + "#breadcrumb",
      itemListElement: trail.map((step, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: step.name,
        item: site + step.path,
      })),
    },
  ];
  if (service)
    items.push({
      "@type": "Service",
      "@id": url + "#service",
      name,
      serviceType: name,
      description,
      url,
      provider: organization,
      areaServed: ["Ahmedabad", "Gujarat", "India"],
    });
  if (faq) items.push(questions(url, faq));
  return <Graph items={items} />;
}

export function Schema() {
  const items = [
    {
      "@type": "ProfessionalService",
      ...organization,
      name: "Skovento",
      url: site + "/",
      telephone: phone,
      email,
      description,
      logo: site + "/icon-512.png",
      image: site + "/social.png",
      areaServed: ["Ahmedabad", "Gujarat", "India"],
      address,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Skovento services",
        itemListElement: serviceGroups.flatMap((group) =>
          group.items.map(([name, description, path]) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name,
              description,
              url: site + path,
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
    questions(site + "/", faq),
  ];
  return <Graph items={items} />;
}

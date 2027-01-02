import type { Metadata } from "next";
import { site } from "./content";

export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = site + path;
  const images = [
    {
      url: "/social.png",
      width: 1200,
      height: 630,
      alt: "Skovento. Build it right. Get it found.",
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      siteName: "Skovento",
      url,
      type: "website",
      locale: "en_IN",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
    robots: {
      index: true,
      follow: true,
      googleBot: { "max-image-preview": "large", "max-snippet": -1 },
    },
  };
}

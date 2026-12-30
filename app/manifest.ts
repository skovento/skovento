import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Skovento",
    short_name: "Skovento",
    description:
      "Plan your website, app or marketing with Skovento in Ahmedabad.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#edf0f3",
    theme_color: "#edf0f3",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      { name: "Free consultation", url: "/#contact" },
      { name: "Lead dashboard", url: "/admin" },
    ],
  };
}

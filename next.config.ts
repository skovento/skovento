import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/services.html", destination: "/#services", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      // Addresses used in the service page documents.
      {
        source: "/website-design.html",
        destination: "/website-development",
        permanent: true,
      },
      {
        source: "/seo-services.html",
        destination: "/seo-services",
        permanent: true,
      },
      { source: "/google-ads.html", destination: "/paid-ads", permanent: true },
      // Temporary: these topics may get pages of their own.
      {
        source: "/ai-search-optimization.html",
        destination: "/seo-services#ai-search",
        permanent: false,
      },
      {
        source: "/local-seo.html",
        destination: "/seo-services#local-seo",
        permanent: false,
      },
      {
        source: "/ecommerce-development.html",
        destination: "/website-development#website-types",
        permanent: false,
      },
      {
        source: "/meta-ads.html",
        destination: "/social-media-marketing#paid-social",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'",
          },
        ],
      },
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
      {
        source: "/sw.js",
        headers: [{ key: "Cache-Control", value: "no-cache" }],
      },
    ];
  },
};
export default config;

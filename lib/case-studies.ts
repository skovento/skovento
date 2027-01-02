import type { Pair } from "./services";

export type CaseStudy = {
  slug: string;
  /** Client name as approved for publication, or "Skovento" for our own work. */
  client: string;
  kind: "Client project" | "Our own project";
  title: string;
  summary: string;
  services: string[];
  before: string;
  work: Pair[];
  outcome: string;
  /** Only add a result you can prove. `source` says where and when it was measured. */
  results?: { value: string; label: string; source: string }[];
};

// Publish real projects only, with the client's written approval for the name and figures.
export const caseStudies: CaseStudy[] = [
  {
    slug: "skovento-website",
    client: "Skovento",
    kind: "Our own project",
    title: "How we built the website you are reading",
    summary:
      "We replaced a three-page HTML site with one that has interactive 3D, an enquiry form and a private lead dashboard.",
    services: ["Website development", "3D and motion", "On-page SEO"],
    before:
      "The earlier Skovento website had three static pages: Home, Services and Contact. Its form opened a WhatsApp message, so there was no list of enquiries to follow up.",
    work: [
      [
        "A custom Next.js build",
        "Pages are prepared in advance and sent as complete HTML, so the text and links do not wait for the 3D to load.",
      ],
      [
        "3D that stays out of the way",
        "The models follow your scroll. Visitors can pause them, and people who prefer reduced motion see still images instead.",
      ],
      [
        "An enquiry form with a dashboard",
        "Each form enquiry is checked and listed in a password-protected dashboard, with a status from New to Won.",
      ],
      [
        "Search foundations",
        "Page titles, structured data, a sitemap and redirects from the old page addresses are part of the build.",
      ],
      [
        "Checks before release",
        "Automated tests cover the form, the dashboard and the layout at screen widths from 320 to 1440 pixels.",
      ],
    ],
    outcome:
      "One website now explains our services, takes enquiries and keeps them in one list. This is our own project, so we show what was built and make no claim about client results.",
  },
];

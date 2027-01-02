import type { SceneName } from "@/app/Scene";

export type Question = {
  question: string;
  answer: string;
  scene: SceneName;
  path: string;
  label: string;
};

/** Typed one by one in the homepage search. */
export const questions: Question[] = [
  {
    question: "Why is my website not getting any enquiries?",
    answer:
      "We find where visitors drop off and fix the page before you pay for more traffic.",
    scene: "landing",
    path: "/website-development",
    label: "Fix my website",
  },
  {
    question: "How can I manage stock, billing and staff in one software?",
    answer:
      "We build custom software around the way your business already works.",
    scene: "flow",
    path: "/#build",
    label: "See software and automation",
  },
  {
    question: "Why did my website traffic suddenly drop?",
    answer:
      "An SEO audit checks indexing, speed, content and links, then lists the fixes by priority.",
    scene: "checks",
    path: "/seo-services",
    label: "Find the cause",
  },
  {
    question: "Why does AI suggest my competitor and not me?",
    answer:
      "We make your services, location and proof clear enough for AI tools to understand.",
    scene: "chat",
    path: "/seo-services#ai-search",
    label: "See AI search help",
  },
  {
    question: "How can I get customers from Instagram?",
    answer:
      "We plan posts, reels and ads, then track the messages and leads they bring.",
    scene: "post",
    path: "/social-media-marketing",
    label: "Grow on Instagram",
  },
];

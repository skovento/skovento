export const phone = "+917096486515";
/** The phone number as people read it. */
export const number = "70964 86515";
export const email = "contact@skovento.com";
export const chat = "https://wa.me/" + phone.slice(1);
export const site = new URL(process.env.SITE_URL || "https://www.skovento.com")
  .origin;
export const title =
  "Web Development & Digital Marketing Agency in Ahmedabad | Skovento";
export const description =
  "Skovento builds websites, software and mobile apps in Ahmedabad and helps businesses attract enquiries through SEO, Google Ads, Meta Ads and local marketing.";

export const goals = [
  "Website development",
  "Ecommerce website",
  "Software & automation",
  "Mobile app development",
  "SEO & local search",
  "AEO & GEO",
  "Google & Meta Ads",
  "Social media marketing",
  "Digital marketing",
  "Branding & content",
  "Website review",
  "Launch plan",
  "Marketing review",
  "Post-launch support",
  "Development & marketing",
  "Help me decide",
] as const;
export type Goal = (typeof goals)[number];
export const statuses = [
  "New",
  "Contacted",
  "Qualified",
  "Won",
  "Closed",
] as const;

export const paths = [
  {
    title: "No website yet",
    text: "Build a website and start collecting enquiries with ads while it’s in progress.",
    action: "Plan my launch",
    goal: "Launch plan",
  },
  {
    title: "Too few enquiries",
    text: "Find out where visitors drop off. Fix the website before spending more on traffic.",
    action: "Review my website",
    goal: "Website review",
  },
  {
    title: "Ready to grow",
    text: "Choose the right marketing channels and invest more in the ones that bring enquiries.",
    action: "Plan my marketing",
    goal: "Digital marketing",
  },
  {
    title: "An app or software idea",
    text: "Map out a new product or replace repetitive manual work with software.",
    action: "Explore my idea",
    goal: "Software & automation",
  },
] as const;

export const serviceGroups = [
  {
    id: "build",
    title: "Website, software and app development",
    intro:
      "For owners who need a better way to sell, serve customers or run their business.",
    action: "Get my development quote",
    goal: "Website development",
    items: [
      [
        "Websites & ecommerce",
        "Show what you do with a clearly designed website or take orders through an online store.",
        "/website-development",
        "Website development",
      ],
      [
        "Software & automation",
        "Manage sales, stock and teams with custom software. Use AI to automate repeat replies and data entry.",
      ],
      [
        "Mobile apps & UI/UX",
        "Take your idea to Android and iOS with screens designed around how your customers use them.",
      ],
    ],
  },
  {
    id: "grow",
    title: "Digital marketing services in Ahmedabad",
    intro:
      "For businesses that want to be found, trusted and contacted. Pick one channel or a planned mix.",
    action: "Get my marketing plan",
    goal: "Digital marketing",
    items: [
      [
        "Search & AI visibility",
        "Reach buyers through SEO and local search. Answer engine optimisation (AEO) and generative engine optimisation (GEO) help search and AI systems understand your business.",
        "/seo-services",
        "SEO services",
      ],
      [
        "Google & Meta Ads",
        "Reach people searching on Google and collect enquiries on Facebook and Instagram.",
        "/paid-ads",
        "Paid ads",
      ],
      [
        "Branding, content & retention",
        "Build a recognisable brand with content writing and social media marketing. Bring customers back with WhatsApp and email campaigns.",
        "/social-media-marketing",
        "Social media marketing",
      ],
    ],
  },
] as const;

export const industries = [
  [
    "Manufacturers & exporters",
    "Show buyers your product catalogue and invite quote requests.",
  ],
  [
    "Shops & showrooms",
    "Bring nearby searchers to your door or your online store.",
  ],
  ["Clinics", "Make appointment enquiries simple for patients."],
  ["Real estate", "Collect buyer requirements before your team calls."],
  [
    "Education & coaching",
    "Turn interest from parents and students into admission enquiries.",
  ],
  ["Startups", "Plan and launch the first version of your product."],
];
export const proposal = [
  ["Scope", "Features and screens", "Channels and monthly work"],
  ["Price", "Project cost and support", "Our fee, with ad spend separate"],
  ["Timeline", "Stages and launch date", "Start date and reviews"],
  ["Success check", "Testing and approval", "Enquiries and tracked results"],
];
export const steps = [
  ["Tell us your goal", "Call, WhatsApp or send the contact form."],
  [
    "Get your proposal",
    "Review the scope, price and timeline before you decide.",
  ],
  ["Approve and begin", "We start once you’re comfortable with the plan."],
];
export const faq = [
  [
    "Can I hire you only for digital marketing?",
    "Yes. You can keep your current website and developer.",
  ],
  [
    "Can I hire you only for development?",
    "Yes. A website, software or app project doesn’t require a marketing plan.",
  ],
  [
    "How much will my website, software or app cost?",
    "The price depends on the pages, features and integrations you need. You get a quote before work starts.",
  ],
  [
    "How long will my project take?",
    "It depends on the scope and how quickly content and approvals are shared. Your proposal shows the timeline.",
  ],
  [
    "Can you redesign my existing website?",
    "Yes. We check it first, then suggest a repair or a rebuild.",
  ],
  [
    "Can you market my business without a website?",
    "Yes, through channels such as Google Business Profile and Meta ads. Website SEO needs a website.",
  ],
  [
    "Is the advertising budget included in your fee?",
    "No. Ad spend is separate from our fee.",
  ],
  [
    "Is there a minimum contract period?",
    "Any minimum period and notice terms are written in your proposal, so you know them before you agree.",
  ],
  [
    "How do I get a quote?",
    "Call " +
      number +
      ", WhatsApp us or use the contact form. Tell us what you need and your budget.",
  ],
  [
    "Do you take projects from outside Ahmedabad?",
    "Yes. Our team is based in Ahmedabad, Gujarat, and works online with clients across India and overseas.",
  ],
];

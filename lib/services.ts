import type { Stage } from "@/app/art/scene";
import type { SceneName } from "@/app/Scene";
import type { Goal } from "./content";

/** An action opens the enquiry form with `goal` selected, or follows `href`. */
export type Action =
  { label: string; goal: Goal } | { label: string; href: string };
export type Pair = readonly [title: string, text: string];

/** Text fields accept inline links written as [label](/path). */
export type Section = {
  id?: string;
  title: string;
  intro?: string;
  after?: string;
  action?: Action;
} & (
  | {
      kind: "offers";
      model: Stage;
      dark?: boolean;
      items: Pair[];
      scenes: SceneName[];
    }
  | { kind: "grid"; items: Pair[] }
  | { kind: "points"; items: (string | Pair)[] }
  | { kind: "steps"; items: Pair[] }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "text" }
  | { kind: "spotlight" }
);

export type Service = {
  slug: string;
  name: string;
  /** Short line and scene for the services menu. */
  hint: string;
  scene: SceneName;
  title: string;
  description: string;
  goal: Goal;
  model: Stage;
  heading: string;
  lead?: string;
  intro: string;
  action: string;
  sections: Section[];
  faqTitle: string;
  faq: Pair[];
  closing: { title: string; text: string };
};

const website: Service = {
  slug: "website-development",
  name: "Website development",
  hint: "Business sites, stores and custom builds",
  scene: "browser",
  title: "Website Development Company in Ahmedabad | Skovento",
  description:
    "Get a fast, mobile-friendly website that explains what you sell and makes it easy to call, message or buy. Business, ecommerce and custom builds in Ahmedabad.",
  goal: "Website development",
  model: "web",
  heading:
    "Website Development Company in Ahmedabad for Businesses That Want More Enquiries",
  lead: "You worked hard to earn your name. Your website should help people trust it.",
  intro:
    "Get a fast, mobile-friendly website that explains what you sell and makes it easy to call, message or buy.",
  action: "Get my website quote",
  sections: [
    {
      kind: "offers",
      id: "website-types",
      model: "build",
      title: "Choose Our Website Design Services for Your Goal",
      scenes: ["browser", "landing", "store", "gallery", "flow"],
      items: [
        [
          "Business Website Development",
          "Present your products, services and proof clearly, with a direct way to enquire.",
        ],
        [
          "Landing Page Design",
          "Send ad visitors to one focused offer with one clear action.",
        ],
        [
          "Ecommerce Website Development",
          "Sell online with product pages, payments and order management.",
        ],
        [
          "Portfolio and Professional Websites",
          "Give doctors, consultants, architects and founders a place to show their work and receive appointments or enquiries.",
        ],
        [
          "Custom Website Development",
          "Build booking, catalogue, login or quotation features around the way your business works.",
        ],
      ],
      action: { label: "Discuss my website", goal: "Website development" },
    },
    {
      kind: "points",
      title: "Website Redesign Services for a Site That Is Holding You Back",
      intro:
        "Slow on mobile, hard to update or not bringing enquiries? Ask us to review it before you pay for a rebuild.",
      items: [
        ["Keep what works", "Useful pages and content stay."],
        [
          "Fix what blocks customers",
          "Improve speed, layout and contact options.",
        ],
        [
          "Move carefully",
          "Old page addresses are mapped and redirected to protect search visibility.",
        ],
      ],
      action: { label: "Request a website review", goal: "Website review" },
    },
    {
      kind: "table",
      title: "What Your Website Project Includes",
      head: ["You get", "Why it matters"],
      rows: [
        ["Mobile-friendly design", "Customers can use it on their phones"],
        [
          "Call, WhatsApp and enquiry buttons",
          "Contacting you takes less effort",
        ],
        ["Basic on-page SEO setup", "Search engines can understand your pages"],
        [
          "Analytics and Search Console setup",
          "You can see visits and search performance",
        ],
        ["SSL setup", "The connection to your site is secured"],
        ["Editing guidance", "Your team can handle agreed content updates"],
      ],
      after: "Your proposal confirms the exact pages, features and inclusions.",
    },
    {
      kind: "text",
      title: "WordPress, Shopify and Custom Development",
      intro:
        "Get WordPress website development for content you want to edit, Shopify or WooCommerce for online selling, or a React and Next.js build for custom needs. We recommend the platform after hearing your goal, budget and team’s comfort.",
    },
    {
      kind: "steps",
      title: "From Your Idea to a Live Website",
      items: [
        [
          "Share your goal",
          "Tell us what you sell, who buys and what the site must do.",
        ],
        [
          "Approve the proposal",
          "Confirm pages, features, price and timeline.",
        ],
        [
          "Review the design",
          "See key screens and request changes within the agreed scope.",
        ],
        [
          "Test and launch",
          "We check forms, links and mobile screens before going live.",
        ],
      ],
      action: {
        label: "Start my website project",
        goal: "Website development",
      },
    },
    {
      kind: "spotlight",
      title: "Get a Clear Website Development Quote",
      intro:
        "Your price depends on the number of pages, design, content, features and integrations. Domain, hosting and paid tools are listed separately, so you know what is one-time and what renews.",
      action: { label: "Ask for pricing", goal: "Website development" },
    },
    {
      kind: "points",
      title: "Why Build Your Website With Skovento?",
      items: [
        ["Direct contact", "Speak with the team by call or WhatsApp."],
        ["Clear approval", "Agree the scope and price before work begins."],
        [
          "Your ownership",
          "Domain, content, code and logins are covered in writing.",
        ],
        [
          "Ready for marketing",
          "Add [SEO services](/seo-services) or [Google Ads management](/paid-ads) when you want to bring visitors.",
        ],
      ],
    },
    {
      kind: "text",
      title: "Website Maintenance Services After Launch",
      intro:
        "Need updates, backups, security checks or new sections? Choose a support plan with the work and response terms written down.",
      action: { label: "Ask about maintenance", goal: "Post-launch support" },
    },
  ],
  faqTitle: "Questions Before You Start Your Website",
  faq: [
    [
      "How much does a website cost in Ahmedabad?",
      "It depends on pages and features. Share your requirement to receive a quote.",
    ],
    [
      "How long will my website take?",
      "Your proposal gives a timeline based on scope, content and approvals.",
    ],
    [
      "Can you redesign my existing website?",
      "Yes. We review it first and recommend repair or rebuild.",
    ],
    [
      "Will my website rank on Google?",
      "A sound setup helps search engines read your site, but no one can guarantee rankings. Ongoing SEO is a separate service.",
    ],
    [
      "Will I own my website?",
      "Your proposal sets out who owns the domain, content, code and logins, so you can check it before you agree. Third-party themes, plugins and tools keep their own licence terms.",
    ],
    [
      "Can you write the website content?",
      "Yes. Content writing can be included in your proposal.",
    ],
  ],
  closing: {
    title: "Your Next Customer May Check Your Website Today",
    text: "Give them a reason to choose you. Tell us what you want your website to do.",
  },
};

const seo: Service = {
  slug: "seo-services",
  name: "SEO services",
  hint: "Google, Maps and AI answers",
  scene: "rank",
  title: "SEO Services in Ahmedabad: Local, AEO & GEO | Skovento",
  description:
    "SEO services in Ahmedabad for calls, forms and sales. Get an audit, on-page and technical SEO, content, local SEO, and AEO and GEO for AI search.",
  goal: "SEO & local search",
  model: "search",
  heading: "SEO Services in Ahmedabad That Help Buyers Find and Choose You",
  intro:
    "Your business deserves more than being the best-kept secret in town. Hire an SEO company that works on what brings calls, forms and sales: your pages, your reputation and your visibility in Google and AI answers.",
  action: "Get a free SEO consultation",
  sections: [
    {
      kind: "points",
      title: "What You Get From Our SEO Agency",
      intro:
        "Skovento provides search engine optimization services for businesses in Ahmedabad, across India and overseas. You get an audit, a priority plan, on-page and technical work, content, authority building and clear reporting.",
      items: [
        "Buyers searching for what you sell can find the right page.",
        "Your business details stay clear and consistent for search engines and AI assistants.",
        "You see what was done, what changed and what comes next.",
      ],
    },
    {
      kind: "spotlight",
      title: "Start With an SEO Audit",
      intro:
        "Already have a website? Our SEO audit services show what is blocking it: crawl and indexing errors, slow mobile pages, weak titles, thin content, broken links and missed buying searches. You receive a fix list in order of priority.",
      action: { label: "Book my website audit", goal: "SEO & local search" },
    },
    {
      kind: "offers",
      model: "grow",
      title: "Our SEO Optimization Service Includes",
      scenes: ["page", "checks", "chat", "network", "redirect"],
      items: [
        [
          "On-Page SEO Service",
          "We improve titles, headings, page copy, internal links, images and more so each page answers one buying need.",
        ],
        [
          "Technical SEO",
          "We fix indexing, speed, mobile usability, redirects, canonical tags and structured data.",
        ],
        [
          "SEO Content Writing Service",
          "Get service pages, product copy and helpful answers written for your buyers and reviewed with your team.",
        ],
        [
          "Link Building Services",
          "We earn mentions through useful content, relevant listings and digital PR. No bought link farms.",
        ],
        [
          "Website SEO Service for Redesigns",
          "Changing your site? We map old addresses and plan redirects to protect your search visibility.",
        ],
      ],
    },
    {
      kind: "points",
      id: "ai-search",
      title: "AEO Service and GEO for AI Search",
      intro:
        "Your buyer may ask Google AI Overviews, AI Mode, ChatGPT, Gemini, Perplexity, Copilot or Claude whom to hire. As your answer engine optimisation (AEO) and generative engine optimisation (GEO) agency, we help these tools find and understand your business.",
      items: [
        "Clear answers to the questions buyers ask before they call.",
        "Consistent facts about your name, services and location.",
        "First-hand proof, such as real projects, reviews and expert input.",
        "Crawl and indexing checks for search and AI search bots.",
        "Tracking of AI referrals and brand mentions where it can be measured.",
      ],
      after:
        "No one can promise a place in an AI answer. We improve the things that make your business easier to find, trust and cite.",
      action: { label: "Check my AI search visibility", goal: "AEO & GEO" },
    },
    {
      kind: "text",
      id: "local-seo",
      title: "Local SEO Services for Calls and Visits",
      intro:
        "Want nearby customers? Get SEO services for your Google Business Profile (formerly Google My Business, or GMB), plus Google Maps SEO services covering categories, photos, reviews and local pages. Searched for an SEO company near me? Meet our Ahmedabad team by call or online.",
      action: { label: "See our local SEO plans", href: "#packages" },
    },
    {
      kind: "text",
      title: "Ecommerce SEO Services for Online Stores",
      intro:
        "Help shoppers reach your category and product pages. We offer Shopify and WordPress SEO services, including WooCommerce stores. Need the store built first? See [ecommerce development](/website-development#website-types).",
    },
    {
      kind: "table",
      id: "packages",
      title: "SEO Packages Built Around Your Goal",
      intro:
        "Choose SEO packages for small business or a wider plan. Every proposal lists the monthly deliverables.",
      head: ["Plan", "Best for", "Main work"],
      rows: [
        [
          "Local",
          "Shops, clinics and service providers",
          "Business Profile, local pages, reviews",
        ],
        [
          "Growth",
          "Businesses targeting more cities",
          "Audit fixes, content, authority",
        ],
        ["Ecommerce", "Online stores", "Categories, products, technical SEO"],
        [
          "Custom",
          "B2B, SaaS and multi-location brands",
          "Scope built around your targets",
        ],
      ],
      action: {
        label: "Compare plans for my business",
        goal: "SEO & local search",
      },
    },
    {
      kind: "text",
      title: "SEO Services Pricing Without Guesswork",
      intro:
        "Your SEO cost depends on website condition, competition, locations and the amount of content needed. We offer monthly SEO services with the scope and fee written down before work begins. Need affordable SEO services? Start with the highest-priority fixes and grow from there.",
      action: { label: "Get my SEO quote", goal: "SEO & local search" },
    },
    {
      kind: "points",
      title: "SEO Services for Small Business and Specialist Sectors",
      intro: "Tell us your market and we will shape the plan around it.",
      items: [
        ["Clinics", "Healthcare SEO services and dental SEO services."],
        [
          "Hotels and restaurants",
          "A hospitality SEO agency approach for stays, tables and events.",
        ],
        [
          "Law firms",
          "SEO services for lawyers with careful, factual content, within bar council rules.",
        ],
        [
          "Manufacturers and exporters",
          "A B2B SEO agency plan for business buyers.",
        ],
        [
          "Software companies",
          "A SaaS SEO agency plan for product and comparison searches.",
        ],
      ],
    },
    {
      kind: "steps",
      title: "Your First Steps With Us",
      items: [
        [
          "Share your website and goal",
          "Tell us what you sell, where and to whom.",
        ],
        [
          "Receive your audit findings and proposal",
          "See priorities, deliverables, fee and timeline.",
        ],
        [
          "Approve the work",
          "We set up tracking, record your starting point and begin fixes.",
        ],
        [
          "Review progress monthly",
          "Check completed work, search visibility, traffic, calls and enquiries.",
        ],
      ],
    },
    {
      kind: "points",
      title: "Choose an SEO Consultant Team You Can Question",
      intro:
        "Comparing the best SEO companies? Ask each one these questions, including us.",
      items: [
        "Who will do the work?",
        "What will be delivered every month?",
        "How are links earned?",
        "Who owns the website, accounts and content?",
        "How are enquiries measured?",
      ],
      after:
        "Speak directly with our SEO team and get answers in plain language.",
      action: { label: "Ask us these questions", goal: "SEO & local search" },
    },
  ],
  faqTitle: "Questions Before You Hire Us",
  faq: [
    [
      "How much do your SEO services cost?",
      "The fee depends on scope. Share your website and goal to receive a written quote.",
    ],
    [
      "How soon will I see results?",
      "SEO usually takes several months. Your starting point and competition affect the pace.",
    ],
    [
      "Do you guarantee first position on Google?",
      "No. No agency can guarantee rankings or AI citations.",
    ],
    [
      "Is AEO or GEO separate from SEO?",
      "They build on SEO. A crawlable, useful and trusted website is the base for both.",
    ],
    [
      "Can I hire you for an audit only?",
      "Yes. Your team can apply the fixes, or you can ask us to do it.",
    ],
    [
      "Do I need a new website before SEO?",
      "Not always. We check your current site first. Without a website, start with [website design services](/website-development).",
    ],
    [
      "Should I run ads while SEO builds?",
      "If you need enquiries sooner, add [Google Ads management](/paid-ads).",
    ],
  ],
  closing: {
    title: "Your Buyers Are Searching. Let Them Find You.",
    text: "Tell us what you sell and where you want to grow. Get a clear next step from our SEO team.",
  },
};

const ads: Service = {
  slug: "paid-ads",
  name: "Paid ads",
  hint: "Search, shopping and video campaigns",
  scene: "target",
  title: "Google Ads & PPC Management in Ahmedabad | Skovento",
  description:
    "Paid advertising services in Ahmedabad: Google Ads, Shopping, YouTube and Microsoft Ads with tracked enquiries, clear reports and ad spend shown separately.",
  goal: "Google & Meta Ads",
  model: "launch",
  heading: "Paid Advertising Services and Google Ad Management in Ahmedabad",
  intro:
    "You need the phone to ring, not just the budget to run out. Hire a PPC agency to put your offer in front of likely buyers and track what each enquiry costs.",
  action: "Get a free ad consultation",
  sections: [
    {
      kind: "points",
      title: "What You Get From Our Google Ads Management Services",
      intro:
        "Skovento plans, builds and manages paid campaigns for businesses in Ahmedabad, across India and overseas.",
      items: [
        "Keyword and audience research based on buying intent.",
        "Ad copy, creatives and landing page advice.",
        "Conversion, call and form tracking.",
        "Regular bid, search term and budget checks, with clear reports.",
      ],
    },
    {
      kind: "spotlight",
      title: "Start With a PPC Audit Service",
      intro:
        "Ads running but enquiries weak? We check wasted search terms, targeting, tracking, ads and landing pages. You receive a fix list in order of priority.",
      action: { label: "Audit my ad account", goal: "Marketing review" },
    },
    {
      kind: "offers",
      model: "grow",
      dark: true,
      title: "Our Google Ads Campaign Management Services",
      scenes: ["target", "channels", "store", "loop", "video", "map"],
      items: [
        [
          "Paid Search Advertising Services",
          "Show up when buyers search for what you sell. We manage keywords, negative keywords, bids and ads, and test AI Max features where they suit your goal.",
        ],
        [
          "Performance Max and Demand Gen",
          "Reach buyers across Google’s channels with strong creatives, clean conversion data and regular review.",
        ],
        [
          "Google Shopping Ads Management Services",
          "Show product images and prices to shoppers, with product feed fixes and campaign control.",
        ],
        [
          "Google Display Advertising and Remarketing Services",
          "Build awareness and bring earlier visitors back, within advertising privacy rules.",
        ],
        [
          "YouTube Ads Management",
          "Use short videos to explain your offer to a chosen audience.",
        ],
        [
          "Google Local Services Ads",
          "Where Google offers them for your market and category, we help you set up and manage them.",
        ],
      ],
    },
    {
      kind: "points",
      title: "More Places to Reach Your Buyers",
      items: [
        [
          "Facebook PPC services",
          "Run Facebook and Instagram campaigns through our [Meta Ads services](/social-media-marketing#paid-social).",
        ],
        [
          "Microsoft Advertising (Bing Ads) management",
          "Reach searchers on Bing and Microsoft’s network.",
        ],
        [
          "Amazon PPC advertising services",
          "Promote your products to marketplace shoppers.",
        ],
        ["LinkedIn Ads", "Reach business decision makers."],
        ["ChatGPT Ads", "Test them where available for your market."],
      ],
    },
    {
      kind: "table",
      id: "packages",
      title: "PPC Management Packages Built Around Your Goal",
      intro:
        "Each proposal lists the platforms, campaigns, reporting dates and fee.",
      head: ["Plan", "Best for", "Main work"],
      rows: [
        [
          "Starter",
          "First-time advertisers",
          "One platform, tracking, core campaigns",
        ],
        [
          "Lead Generation",
          "Service businesses",
          "Search and social leads, call tracking",
        ],
        [
          "Ecommerce",
          "Online stores",
          "Shopping, Performance Max, remarketing",
        ],
        [
          "Custom",
          "Multi-location, B2B and overseas",
          "Platforms and scope based on targets",
        ],
      ],
      action: { label: "Compare plans", goal: "Google & Meta Ads" },
    },
    {
      kind: "text",
      title: "Google Ads Management Cost and Ad Budget",
      intro:
        "You pay two things: our management fee and the ad spend charged by the platform. Your PPC advertising cost depends on competition, location, keywords and goals. Need affordable PPC management? Start with one focused campaign and grow it when tracked results support it.",
      action: { label: "Get my ad quote", goal: "Google & Meta Ads" },
    },
    {
      kind: "points",
      title: "Google Ads Management for Small Business and Your Sector",
      items: [
        [
          "Online stores",
          "Ecommerce Google Ads management tied to products and sales.",
        ],
        [
          "Property",
          "Real estate PPC services for project and buyer enquiries.",
        ],
        [
          "Dental practices",
          "A dental PPC company approach focused on appointment requests, within medical advertising rules.",
        ],
        [
          "Law firms",
          "Google Ads management for lawyers in markets where professional rules allow advertising.",
        ],
        [
          "Software firms",
          "Google Ads for SaaS companies built around trials and demos.",
        ],
      ],
    },
    {
      kind: "steps",
      title: "From First Call to Live Ads",
      items: [
        ["Share your goal and budget", "Tell us what you sell and where."],
        ["Approve the plan", "Review platforms, campaigns, budget and fee."],
        [
          "Set up tracking and ads",
          "We test tracking and you approve the ads.",
        ],
        [
          "Launch and improve",
          "We review spend and enquiries and adjust the campaigns.",
        ],
      ],
    },
    {
      kind: "points",
      title: "Why Hire Skovento as Your Google Ads Agency?",
      items: [
        "Speak with your Google Ads specialist by call or WhatsApp.",
        "Keep ownership of your ad account and data.",
        "See ad spend and our fee separately.",
        "Add a [website or landing page](/website-development) from the same team.",
      ],
    },
  ],
  faqTitle: "Questions Before You Hire a PPC Company",
  faq: [
    [
      "How much should I spend on ads?",
      "It depends on your market and goal. We suggest a test budget after research.",
    ],
    [
      "How soon can ads bring enquiries?",
      "Traffic can start after ads are approved. Results usually take testing and improvement.",
    ],
    [
      "Can you guarantee leads or sales?",
      "No. Results depend on the market, offer, budget and follow-up.",
    ],
    [
      "Do I need a website?",
      "Not for every campaign. Lead forms and click-to-WhatsApp ads can work without one. Most search campaigns need a landing page.",
    ],
    [
      "Will my ads appear in AI Overviews?",
      "Eligible campaigns may show there in some markets. No one can promise a placement. For unpaid visibility, see our [SEO services](/seo-services).",
    ],
    [
      "Can you manage my existing account?",
      "Yes. We can start with an audit and take over with your approval.",
    ],
    [
      "Do you offer PPC outsourcing services?",
      "Yes. Agencies and in-house teams can ask us to handle agreed campaign work.",
    ],
  ],
  closing: {
    title: "Ready to Spend Your Ad Budget With a Clear Plan?",
    text: "Tell us your goal. Get professional PPC management services built around it.",
  },
};

const social: Service = {
  slug: "social-media-marketing",
  name: "Social media marketing",
  hint: "Posts, reels, replies and creators",
  scene: "post",
  title: "Social Media Marketing Agency in Ahmedabad | Skovento",
  description:
    "Social media marketing in Ahmedabad: strategy, posts, reels, page management, community replies, paid campaigns and creators, with monthly reporting.",
  goal: "Social media marketing",
  model: "chat",
  heading:
    "Social Media Marketing Agency in Ahmedabad That Turns Attention Into Enquiries",
  intro:
    "You have a business worth talking about. Hire a social media marketing agency to plan, create and manage content that helps buyers notice you, trust you and message you.",
  action: "Get a free consultation",
  sections: [
    {
      kind: "points",
      title: "What You Get From Our Social Media Marketing Service",
      intro:
        "Skovento offers social media and marketing services for businesses in Ahmedabad, across India and overseas: strategy, posts, reels, page management, community replies, paid campaigns and monthly reporting.",
      items: [
        "A content calendar you approve before publishing.",
        "Designs and captions that match your brand.",
        "Clear tracking of messages, leads and page growth.",
      ],
    },
    {
      kind: "offers",
      model: "build",
      title: "Social Media Management That Saves Your Time",
      scenes: ["plan", "post", "chat"],
      intro:
        "Running pages between customer calls is hard. Our social media management service handles planning, publishing and replies within agreed rules and hours, so your pages stay active.",
      items: [
        [
          "Social Media Strategy Services",
          "Get your audience, platforms, content themes and goals in one plan.",
        ],
        [
          "Content Creation and Social Media Management",
          "Receive post designs, short videos, captions and scheduling from one team.",
        ],
        [
          "Community Replies",
          "Questions and leads are answered or passed to your team quickly, as agreed.",
        ],
      ],
      action: {
        label: "Manage my social media",
        goal: "Social media marketing",
      },
    },
    {
      kind: "grid",
      title: "Social Media Marketing on the Platforms Your Buyers Use",
      items: [
        [
          "Facebook, Instagram and More",
          "Build your local audience with posts, reels, stories and offers. Get Instagram page management and Facebook content management in one plan.",
        ],
        [
          "LinkedIn",
          "Reach decision makers with company updates and founder content. Add LinkedIn advertising management for targeted B2B campaigns.",
        ],
        [
          "YouTube, X and Pinterest",
          "Choose these when your buyers use them. We do not add platforms just to fill a package.",
        ],
      ],
    },
    {
      kind: "spotlight",
      id: "paid-social",
      title: "Paid Social Media Services for Faster Reach",
      intro:
        "Want enquiries while your organic audience grows? Get campaigns with audience targeting, ad creatives, testing and lead tracking. Ad spend is billed separately from our fee.",
      action: { label: "Plan my paid campaign", goal: "Google & Meta Ads" },
    },
    {
      kind: "text",
      title: "Social Influencer Marketing With Creators Who Fit",
      intro:
        "We shortlist creators by audience, location and relevance, agree deliverables and track the campaign. Paid partnerships are clearly disclosed.",
      action: {
        label: "Plan a creator campaign",
        goal: "Social media marketing",
      },
    },
    {
      kind: "table",
      id: "packages",
      title: "Social Media Packages Built Around Your Goal",
      intro:
        "Every proposal for our social media marketing packages lists the platforms, number of posts and videos, reply hours and fee.",
      head: ["Plan", "Best for", "Main work"],
      rows: [
        [
          "Starter",
          "New and local businesses",
          "Page setup, monthly calendar, posts",
        ],
        [
          "Growth",
          "Brands wanting more enquiries",
          "Posts, reels, replies, reporting",
        ],
        [
          "Lead Generation",
          "Businesses ready to advertise",
          "Content, ad campaigns, lead tracking",
        ],
        [
          "Custom",
          "Multi-location, B2B and ecommerce",
          "Platforms and volume based on your goals",
        ],
      ],
      action: { label: "Compare plans", goal: "Social media marketing" },
    },
    {
      kind: "text",
      title: "Social Media Marketing Pricing Plans Without Surprises",
      intro:
        "Your social media campaign cost depends on platforms, content volume, video production, creator fees and ad budget. Looking for affordable social media marketing services? Start with one or two platforms and add more as results support it.",
      action: { label: "Get my quote", goal: "Social media marketing" },
    },
    {
      kind: "points",
      title: "Social Media Marketing for Small Business and Your Sector",
      items: [
        [
          "Restaurants",
          "A social media marketing plan focused on menus, visits and bookings.",
        ],
        [
          "Real estate",
          "Real estate social media marketing services for project awareness and buyer leads.",
        ],
        [
          "Clinics",
          "Social media marketing for dental clinics and social media management for doctors, with careful content.",
        ],
        ["Hotels", "Social media management built around stays and events."],
        [
          "Online stores",
          "An ecommerce social media plan that links content and ads to products.",
        ],
        [
          "Manufacturers and software firms",
          "B2B social media marketing services to reach business buyers.",
        ],
      ],
    },
    {
      kind: "text",
      title: "Get Found Beyond the Feed",
      intro:
        "Buyers also check Google and AI assistants before they message. We keep your business name, services and location consistent on your profiles, and write captions and video titles that answer real buying questions. For wider search visibility, add [AEO and GEO services](/seo-services#ai-search).",
    },
    {
      kind: "steps",
      title: "Start Your Campaign in Four Steps",
      items: [
        ["Share your goal", "Tell us what you sell and who buys it."],
        [
          "Approve your plan",
          "Review platforms, content, reply rules and price.",
        ],
        ["Approve your calendar", "See posts before they go live."],
        [
          "Launch and review monthly",
          "Check reach, messages and leads, then adjust the plan.",
        ],
      ],
    },
    {
      kind: "points",
      title: "Why Hire Skovento as Your Social Media Agency?",
      items: [
        "Talk directly with the team by call or WhatsApp.",
        "Keep ownership of your pages and ad accounts.",
        "Get real engagement work, with no bought followers or fake reviews.",
        "Add a [website](/website-development), [SEO](/seo-services) or [ads](/paid-ads) from the same team.",
      ],
    },
  ],
  faqTitle: "Questions Before You Hire Us",
  faq: [
    [
      "What do your social media marketing agency services include?",
      "Your plan can include strategy, content, page management, replies, ads, creators and reports.",
    ],
    [
      "How much will it cost?",
      "The fee depends on scope. Ad spend and creator fees are separate.",
    ],
    [
      "Can you guarantee followers or sales?",
      "No. We agree what to measure and show you the results.",
    ],
    [
      "Do I need a website to start?",
      "No. Your pages, Google Business Profile and click-to-WhatsApp ads can bring enquiries. A [website](/website-development) helps as you grow.",
    ],
    ["Who approves the posts?", "You do, before they are published."],
    [
      "I searched for a social media marketing agency near me. Can we meet?",
      "Contact our Ahmedabad team to arrange a call or meeting.",
    ],
  ],
  closing: {
    title: "Your Next Customer Is Already Scrolling",
    text: "Give them a reason to stop and message you.",
  },
};

export const services = [website, seo, ads, social];

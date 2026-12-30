import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  MessageCircle,
  Phone,
  Plus,
  Rocket,
  Store,
  Globe2,
  ScanSearch,
  ChartNoAxesCombined,
  Blocks,
} from "lucide-react";
import {
  title,
  description,
  site,
  paths,
  industries,
  serviceGroups,
  proposal,
  steps,
  faq,
  phone,
  chat,
} from "@/lib/content";
import { Navigation } from "./Navigation";
import { Enquiry, Enquire } from "./Enquiry";
import { Install } from "./Install";
import { Brand } from "./Brand";
import { Schema } from "./Schema";
import { Motion } from "./art/Motion";
import type { Stage } from "./art/scene";

export const metadata: Metadata = {
  alternates: { canonical: site + "/" },
  openGraph: {
    title,
    description,
    siteName: "Skovento",
    url: site + "/",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/social.png",
        width: 1200,
        height: 630,
        alt: "Skovento. Build it right. Get it found.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/social.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1 },
  },
};
const icons = [Factory, Store, HeartPulse, Building2, GraduationCap, Rocket];
const pathIcons = [Globe2, ScanSearch, ChartNoAxesCombined, Blocks];
const specialties = [
  "Web development",
  "Digital marketing",
  "App development",
  "UI/UX design",
  "SEO & GEO",
  "AI automation",
  "Branding",
];

function Model({ name }: { name: Stage }) {
  return (
    <div className="visual" aria-hidden="true">
      <div className="model" data-model={name}>
        <Image
          src={"/" + (name === "finish" ? "fold" : name) + ".webp"}
          alt=""
          fill
          unoptimized
          preload={name === "fold"}
        />
      </div>
    </div>
  );
}

function Burst() {
  return (
    <svg className="burst" viewBox="0 0 32 32" aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <path
          key={i}
          d="M16 0v32"
          transform={`rotate(${30 * i} 16 16)`}
          stroke="currentColor"
          strokeWidth="3.8"
        />
      ))}
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Schema />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <section id="home" className="hero">
          <div className="wrap intro">
            <div className="copy">
              <h1>
                <span className="eyebrow">
                  <i />
                  Web development &amp; digital marketing agency in Ahmedabad
                </span>
                <span className="headline">
                  <span className="line">Build it right.</span>{" "}
                  <span className="line">
                    Get it <em>found.</em>
                  </span>
                </span>
              </h1>
              <p>
                You’ve given your business everything. It deserves to be chosen.
                Whether you need something built or need more customers, start
                exactly where you are.
              </p>
              <div className="actions">
                <a className="btn primary" href="#build">
                  I need something built <ArrowUpRight />
                </a>
                <a className="btn glass" href="#grow">
                  I need more customers <ArrowUpRight />
                </a>
              </div>
            </div>
            <Model name="fold" />
            <Motion />
            <a className="scrollCue" href="#start">
              <span>
                <ArrowDown size={15} />
              </span>
              Scroll to explore
            </a>
          </div>
        </section>
        <div className="rail" aria-hidden="true">
          <div>
            {[0, 1].map((i) => (
              <div key={i}>
                {specialties.map((s) => (
                  <span key={s}>
                    <Burst />
                    {s}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <section id="start" className="wrap block">
          <div className="split">
            <div className="reveal">
              <span className="kicker">Your starting point</span>
              <h2>
                Where is your business <em>today?</em>
              </h2>
              <p>
                Choose the situation that fits your business. We’ll help you
                plan what comes next.
              </p>
            </div>
            <div className="pathList">
              {paths.map((path, i) => {
                const Icon = pathIcons[i];
                return (
                  <article key={path.title} className="reveal">
                    <span className="symbol">
                      <Icon />
                    </span>
                    <div>
                      <h3>{path.title}</h3>
                      <p>{path.text}</p>
                      <Enquire goal={path.goal}>{path.action}</Enquire>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
          <div className="note reveal">
            <h3>No website yet? You can still get enquiries.</h3>
            <p>
              We can set up your Google Business Profile and run Meta lead ads
              or click-to-WhatsApp ads while we build your site. Website SEO
              begins after launch.
            </p>
            <Enquire goal="Launch plan">Plan my launch</Enquire>
          </div>
        </section>
        <div id="services">
          {serviceGroups.map((group, index) => (
            <section id={group.id} className="service" key={group.id}>
              <div className="wrap block split">
                <div className="stage">
                  <Model name={index === 0 ? "build" : "grow"} />
                </div>
                <div className="serviceContent">
                  <div className="reveal">
                    <span className="kicker">
                      0{index + 1} / {group.id}
                    </span>
                    <h2>{group.title}</h2>
                    <p>{group.intro}</p>
                  </div>
                  {group.items.map(([name, text]) => (
                    <div className="offer reveal" key={name}>
                      <h3>{name}</h3>
                      <p>{text}</p>
                    </div>
                  ))}
                  <Enquire goal={group.goal} className="btn primary">
                    {group.action}
                  </Enquire>
                </div>
              </div>
            </section>
          ))}
        </div>
        <section id="industries" className="wrap block">
          <div className="reveal">
            <span className="kicker">Industries</span>
            <h2>
              Built around your <em>kind of business.</em>
            </h2>
          </div>
          <div className="industries">
            {industries.map(([name, text], i) => {
              const Icon = icons[i];
              return (
                <article key={name} className="reveal">
                  <Icon size={30} />
                  <h3>{name}</h3>
                  <p>{text}</p>
                </article>
              );
            })}
          </div>
          <a className="textLink" href="#services">
            View all services <ArrowUpRight />
          </a>
        </section>
        <aside className="wrap review reveal">
          <div>
            <span className="kicker">Marketing review</span>
            <h2>Get a second opinion before you renew.</h2>
          </div>
          <div>
            <p>
              Already running campaigns? We’ll check which ones bring enquiries,
              who controls your accounts and pages, and what to collect from
              your current provider during handover.
            </p>
            <Enquire goal="Marketing review" className="btn light">
              Request a second opinion
            </Enquire>
          </div>
        </aside>
        <section id="process" className="wrap block">
          <div className="split processBody">
            <div>
              <div className="reveal">
                <span className="kicker">Our process</span>
                <h2>
                  Start in <em>three</em> simple steps.
                </h2>
              </div>
              <div className="steps">
                {steps.map(([title, text], i) => (
                  <div key={title} className="reveal">
                    <b>0{i + 1}</b>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Model name="launch" />
          </div>
          <div className="split plan reveal">
            <div>
              <h2>See the plan before you spend a rupee.</h2>
              <p>
                Approve features, screens, price and timeline first. Review
                progress in stages, test before launch and agree in writing who
                owns the code, domain and data.
              </p>
              <Enquire goal="Help me decide">Ask for your proposal</Enquire>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Your proposal</th>
                  <th>Build projects</th>
                  <th>Marketing plans</th>
                </tr>
              </thead>
              <tbody>
                {proposal.map(([name, a, b]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    <td>{a}</td>
                    <td>{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="note reveal">
            <h3>Need support after launch?</h3>
            <p>
              Ask us to include updates, fixes or new features in your proposal.
              We’ll spell out the work covered and the cost.
            </p>
            <Enquire goal="Post-launch support">Ask about support</Enquire>
          </div>
        </section>
        <section id="faq" className="wrap block split">
          <div className="reveal">
            <span className="kicker">FAQs</span>
            <h2>Straight answers before we start.</h2>
          </div>
          <div>
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={22} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="contact">
          <div className="wrap block split">
            <div>
              <h2>
                Build it, grow it, <em>or both.</em>
              </h2>
              <p>
                Tell us where you are. We’ll help you choose your next step.
              </p>
              <div className="actions">
                <a href={chat} className="btn ink">
                  <MessageCircle />
                  WhatsApp us
                </a>
                <a href={"tel:" + phone} className="btn glass">
                  <Phone />
                  9104450552
                </a>
              </div>
              <Model name="finish" />
              <h3>Rooted in Ahmedabad.</h3>
              <p>
                Talk directly to our team in Gujarat. We work across India and
                overseas through calls and online meetings. Your business stays
                yours.
              </p>
            </div>
            <Enquiry />
          </div>
        </section>
      </main>
      <footer className="wrap">
        <Brand />
        <span>© {new Date().getFullYear()} Skovento · Ahmedabad, India</span>
        <Install />
        <a href="#home">
          Back to top <ArrowUp size={17} />
        </a>
      </footer>
    </>
  );
}

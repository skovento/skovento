import type { Metadata } from "next";
import {
  ArrowUpRight,
  ArrowDown,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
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
  paths,
  industries,
  serviceGroups,
  proposal,
  steps,
  faq,
} from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Ask } from "./Ask";
import { Enquire } from "./Enquiry";
import { Model } from "./Model";
import { Offers } from "./Offers";
import { Contact, Faq, Steps } from "./Parts";
import { Shell } from "./Shell";
import { Scene, type SceneName } from "./Scene";
import { Schema } from "./Schema";
import { Tabs } from "./Tabs";
import { Motion } from "./art/Motion";

export const metadata: Metadata = pageMetadata("/", title, description);
const icons = [Factory, Store, HeartPulse, Building2, GraduationCap, Rocket];
const pathIcons = [Globe2, ScanSearch, ChartNoAxesCombined, Blocks];
const pathScenes: SceneName[] = ["browser", "checks", "rank", "flow"];
const offerScenes: SceneName[][] = [
  ["browser", "flow", "phone"],
  ["rank", "target", "post"],
];
const specialties = [
  "Web development",
  "Digital marketing",
  "App development",
  "UI/UX design",
  "SEO & GEO",
  "AI automation",
  "Branding",
];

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
      <Shell>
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
            <Ask />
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
          <div className="lead reveal">
            <span className="kicker">Your starting point</span>
            <h2>
              Where is your business <em>today?</em>
            </h2>
            <p>
              Choose the situation that fits your business. We’ll help you plan
              what comes next.
            </p>
          </div>
          <Tabs
            label="Where is your business today?"
            tabs={paths.map((path, i) => {
              const Icon = pathIcons[i];
              return {
                name: (
                  <>
                    <Icon size={20} aria-hidden="true" />
                    {path.title}
                  </>
                ),
                panel: (
                  <div className="situation">
                    <div>
                      <h3>{path.title}</h3>
                      <p>{path.text}</p>
                      <Enquire goal={path.goal} className="btn primary">
                        {path.action}
                      </Enquire>
                    </div>
                    <Scene name={pathScenes[i]} />
                  </div>
                ),
              };
            })}
          />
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
              <Offers
                model={<Model name={index === 0 ? "build" : "grow"} />}
                heading={
                  <div className="reveal">
                    <span className="kicker">
                      0{index + 1} / {group.id}
                    </span>
                    <h2>{group.title}</h2>
                    <p>{group.intro}</p>
                  </div>
                }
                action={
                  <Enquire goal={group.goal} className="btn primary">
                    {group.action}
                  </Enquire>
                }
                items={group.items.map(([name, text, path, label], i) => ({
                  name,
                  text,
                  path,
                  label,
                  scene: offerScenes[index][i],
                }))}
              />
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
                <article key={name} className="reveal sheet lit">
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
              <Steps items={steps} />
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
            <Tabs
              label="What your proposal covers"
              tabs={["Build projects", "Marketing plans"].map((name, i) => ({
                name,
                panel: (
                  <dl className="covers">
                    {proposal.map(([term, ...details]) => (
                      <div key={term}>
                        <dt>{term}</dt>
                        <dd>{details[i]}</dd>
                      </div>
                    ))}
                  </dl>
                ),
              }))}
            />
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
        <Faq title="Straight answers before we start." items={faq} />
        <Contact
          title={
            <>
              Build it, grow it, <em>or both.</em>
            </>
          }
          text="Tell us where you are. We’ll help you choose your next step."
        />
      </Shell>
    </>
  );
}

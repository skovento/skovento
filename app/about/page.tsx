import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";
import { Enquire } from "../Enquiry";
import { Model } from "../Model";
import { Offers } from "../Offers";
import { Contact, Hero, Points } from "../Parts";
import { PageSchema } from "../Schema";
import { Shell } from "../Shell";

const page = {
  path: "/about",
  title: "About Skovento | Web & Marketing Agency in Ahmedabad",
  description:
    "Skovento is an Ahmedabad agency that builds websites, software and apps and markets them through search, ads and social media. See how we work with you.",
};
export const metadata = pageMetadata(page.path, page.title, page.description);

const summaries: Record<string, string> = {
  "website-development":
    "Business websites, landing pages, online stores and custom builds.",
  "seo-services":
    "Audits, technical fixes, content, local search and visibility in AI answers.",
  "paid-ads":
    "Google, YouTube, Microsoft and marketplace campaigns with tracked enquiries.",
  "social-media-marketing":
    "Content, page management, replies, paid social and creators.",
};

export default function About() {
  return (
    <>
      <PageSchema {...page} name="About us" type="AboutPage" />
      <Shell>
        <Hero
          kicker="About Skovento"
          title={
            <>
              The people who build it also help you get it <em>found.</em>
            </>
          }
          model="fold"
        >
          <p>
            Skovento is a web development and digital marketing agency in
            Ahmedabad, Gujarat. We build websites, software and mobile apps, and
            help businesses bring in enquiries through search, ads and social
            media.
          </p>
          <div className="actions">
            <Enquire goal="Help me decide" className="btn primary">
              Talk to our team
            </Enquire>
            <Link href="/case-studies" className="btn glass">
              See our work <ArrowUpRight />
            </Link>
          </div>
        </Hero>
        <section className="wrap block split text">
          <h2 className="reveal">Why we started Skovento</h2>
          <div className="reveal">
            <p>
              Too often, one team builds a website and another is hired months
              later to bring visitors to it. By then the pages, speed and
              enquiry form are already decided, and the marketing has to work
              around them.
            </p>
            <p>
              We put both jobs in one place. The site is planned around how
              customers will find it and what they need to do when they arrive.
              You can still hire us for one side only and keep your current
              developer or marketing team.
            </p>
          </div>
        </section>
        <section className="service">
          <Offers
            model={<Model name="build" />}
            heading={
              <div className="reveal">
                <h2>What we do</h2>
                <p>Choose one service or a planned mix.</p>
              </div>
            }
            items={[
              ...services.map(({ slug, name, scene }) => ({
                name,
                text: summaries[slug],
                scene,
                path: "/" + slug,
                label: "View service",
              })),
              {
                name: "Software, automation and apps",
                text: "Custom tools for sales, stock and teams, and apps for Android and iOS.",
                scene: "flow",
                path: "/#build",
                label: "View service",
              },
            ]}
          />
        </section>
        <section className="wrap block split">
          <div className="sticky reveal">
            <h2>What you can expect from us</h2>
            <p>
              These are working rules, not slogans. Ask us about any of them
              before you sign.
            </p>
          </div>
          <Points
            items={[
              [
                "The plan comes before the bill",
                "You approve the scope, price and timeline in writing before work begins.",
              ],
              [
                "You talk to the team",
                "Call or WhatsApp us directly about your project.",
              ],
              [
                "Your business stays yours",
                "You keep your ad accounts and pages. Ownership of your domain, content, code and logins is written into the proposal.",
              ],
              [
                "Ad spend is shown separately",
                "You can see what goes to the platform and what goes to us.",
              ],
              [
                "No guaranteed rankings",
                "Nobody can promise first position, a place in an AI answer or a number of leads. We agree what to measure and show you the results.",
              ],
              [
                "No shortcuts that cost you later",
                "We do not use bought followers, fake reviews or link farms.",
              ],
            ]}
          />
        </section>
        <section className="wrap review reveal">
          <h2>Based in Ahmedabad. Working across India and overseas.</h2>
          <div>
            <p>
              Local businesses can arrange a call or a meeting. Everyone else
              works with us through calls and online meetings, with the same
              written plan and reviews.
            </p>
            <Link href="/contact" className="btn light">
              Contact us <ArrowUpRight />
            </Link>
          </div>
        </section>
        <Contact
          title="Tell us about your business."
          text="Share what you sell and what you want next. We’ll suggest where to start."
        />
      </Shell>
    </>
  );
}

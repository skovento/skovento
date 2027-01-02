import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/lib/case-studies";
import { pageMetadata } from "@/lib/seo";
import { Enquire } from "../Enquiry";
import { Contact, Hero, Points } from "../Parts";
import { PageSchema } from "../Schema";
import { Shell } from "../Shell";

const page = {
  path: "/case-studies",
  title: "Case Studies | Skovento, Ahmedabad",
  description:
    "See how Skovento plans and builds projects: the starting point, the work done and what was delivered, with a source for every result we publish.",
};
export const metadata = pageMetadata(page.path, page.title, page.description);

export default function CaseStudies() {
  return (
    <>
      <PageSchema {...page} name="Case studies" type="CollectionPage" />
      <Shell>
        <Hero
          kicker="Case studies"
          title={
            <>
              See the work, <em>not just the promise.</em>
            </>
          }
          model="web"
        >
          <p>
            Each case study shows where the project started, what we did and
            what was delivered.
          </p>
          <div className="actions">
            <Enquire goal="Help me decide" className="btn primary">
              Discuss your project
            </Enquire>
          </div>
        </Hero>
        <section className="wrap block" aria-label="Projects">
          {caseStudies.map((study) => (
            <article className="study reveal" key={study.slug}>
              <div>
                <span className="kicker">
                  {study.kind} / {study.client}
                </span>
                <h2>
                  <Link href={"/case-studies/" + study.slug}>
                    {study.title}
                  </Link>
                </h2>
              </div>
              <div>
                <p>{study.summary}</p>
                <ul className="tags">
                  {study.services.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
                <span className="textLink">
                  Read the case study <ArrowUpRight aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </section>
        <section className="wrap block split standards">
          <div className="reveal">
            <h2>How we report our work</h2>
            <p>So you can judge a project on facts.</p>
          </div>
          <Points
            items={[
              [
                "Real projects only",
                "Client work appears with the client’s permission. Our own projects are labelled as ours.",
              ],
              [
                "Results with a source",
                "A figure is published only when we can say where and when it was measured.",
              ],
              [
                "The starting point included",
                "A result means little without knowing what the business had before.",
              ],
            ]}
          />
        </section>
        <Contact
          title="Want to talk about a project like yours?"
          text="Tell us your sector and goal. We’ll explain how we would approach it."
        />
      </Shell>
    </>
  );
}

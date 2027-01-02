import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { caseStudies } from "@/lib/case-studies";
import { pageMetadata } from "@/lib/seo";
import { Contact, Hero, Points } from "../../Parts";
import { PageSchema } from "../../Schema";
import { Shell } from "../../Shell";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

async function find(params: Props["params"]) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug) ?? notFound();
  return {
    study,
    path: "/case-studies/" + slug,
    title: study.title + " | Skovento",
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { study, path, title } = await find(params);
  return pageMetadata(path, title, study.summary);
}

export default async function CaseStudyPage({ params }: Props) {
  const { study, path, title } = await find(params);
  return (
    <>
      <PageSchema
        path={path}
        name={study.title}
        title={title}
        description={study.summary}
        parent={{ path: "/case-studies", name: "Case studies" }}
      />
      <Shell>
        <Hero
          kicker={study.kind + " / " + study.client}
          title={study.title}
          model="web"
        >
          <p>{study.summary}</p>
          <ul className="tags">
            {study.services.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </Hero>
        <section className="wrap block split text">
          <h2 className="reveal">The starting point</h2>
          <p className="reveal">{study.before}</p>
        </section>
        <section className="wrap block split">
          <h2 className="sticky reveal">What we did</h2>
          <Points items={study.work} />
        </section>
        <section className="wrap review reveal">
          <h2>{study.results ? "The results" : "What was delivered"}</h2>
          <div>
            <p>{study.outcome}</p>
            {study.results && (
              <dl className="results">
                {study.results.map(({ value, label, source }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                    <dd>{source}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>
        <div className="wrap back">
          <Link className="textLink" href="/case-studies">
            <ArrowLeft /> All case studies
          </Link>
        </div>
        <Contact
          title="Have something to build?"
          text="Tell us what you want your website or software to do."
        />
      </Shell>
    </>
  );
}

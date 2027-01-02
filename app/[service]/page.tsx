import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { chat } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { services, type Action, type Section } from "@/lib/services";
import { Enquire } from "../Enquiry";
import { Model } from "../Model";
import { Offers } from "../Offers";
import { Contact, Faq, Hero, Points, Steps } from "../Parts";
import { Rich } from "../Rich";
import { PageSchema } from "../Schema";
import { Shell } from "../Shell";

type Props = { params: Promise<{ service: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map(({ slug }) => ({ service: slug }));
}

async function find(params: Props["params"]) {
  const { service } = await params;
  return services.find(({ slug }) => slug === service) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, title, description } = await find(params);
  return pageMetadata("/" + slug, title, description);
}

function Cta({ action, className }: { action?: Action; className?: string }) {
  if (!action) return null;
  if ("goal" in action)
    return (
      <Enquire goal={action.goal} className={className}>
        {action.label}
      </Enquire>
    );
  return (
    <a href={action.href} className={className ?? "textLink"}>
      {action.label} <ArrowUpRight aria-hidden="true" />
    </a>
  );
}

function Heading({ section }: { section: Section }) {
  return (
    <div className="reveal">
      <h2>{section.title}</h2>
      {section.intro && (
        <p>
          <Rich>{section.intro}</Rich>
        </p>
      )}
    </div>
  );
}

function Block({ section }: { section: Section }) {
  const { id, title, intro, after, action } = section;
  switch (section.kind) {
    case "offers":
      return (
        <section id={id} className={section.dark ? "service dark" : "service"}>
          <Offers
            model={<Model name={section.model} />}
            heading={<Heading section={section} />}
            action={<Cta action={action} className="btn primary" />}
            items={section.items.map(([name, text], i) => ({
              name,
              text,
              scene: section.scenes[i],
            }))}
          />
        </section>
      );
    case "grid":
      return (
        <section id={id} className="wrap block">
          <Heading section={section} />
          <div className="industries">
            {section.items.map(([name, text]) => (
              <article key={name} className="reveal sheet lit">
                <h3>{name}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <Cta action={action} />
        </section>
      );
    case "spotlight":
      return (
        <section id={id} className="wrap review reveal">
          <h2>{title}</h2>
          <div>
            <p>{intro}</p>
            <Cta action={action} className="btn light" />
          </div>
        </section>
      );
    case "text":
      return (
        <section id={id} className="wrap block split text">
          <h2 className="reveal">{title}</h2>
          <div className="reveal">
            <p>
              <Rich>{intro ?? ""}</Rich>
            </p>
            <Cta action={action} />
          </div>
        </section>
      );
    default:
      return (
        <section id={id} className="wrap block split">
          <div className="sticky">
            <Heading section={section} />
            <Cta action={action} />
          </div>
          <div>
            {section.kind === "points" && <Points items={section.items} />}
            {section.kind === "steps" && <Steps items={section.items} />}
            {section.kind === "table" && (
              <table className="reveal">
                <thead>
                  <tr>
                    {section.head.map((cell) => (
                      <th key={cell} scope="col">
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.rows.map(([name, ...cells]) => (
                    <tr key={name}>
                      <th scope="row">{name}</th>
                      {cells.map((cell) => (
                        <td key={cell}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {after && <p className="after">{after}</p>}
          </div>
        </section>
      );
  }
}

export default async function ServicePage({ params }: Props) {
  const service = await find(params);
  return (
    <>
      <PageSchema
        path={"/" + service.slug}
        name={service.name}
        title={service.title}
        description={service.description}
        faq={service.faq}
        service
      />
      <Shell>
        <Hero
          kicker={service.name}
          title={service.heading}
          model={service.model}
        >
          <p>
            {service.lead && <strong>{service.lead} </strong>}
            {service.intro}
          </p>
          <div className="actions">
            <Enquire goal={service.goal} className="btn primary">
              {service.action}
            </Enquire>
            <a href={chat} className="btn glass">
              WhatsApp us <MessageCircle />
            </a>
          </div>
        </Hero>
        <div className="sections">
          {service.sections.map((section) => (
            <Block key={section.title} section={section} />
          ))}
        </div>
        <Faq title={service.faqTitle} items={service.faq} />
        <Contact
          title={service.closing.title}
          text={service.closing.text}
          goal={service.goal}
        />
      </Shell>
    </>
  );
}

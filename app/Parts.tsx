import { MessageCircle, Phone, Plus } from "lucide-react";
import { chat, number, phone, type Goal } from "@/lib/content";
import type { Pair } from "@/lib/services";
import { Enquiry } from "./Enquiry";
import { Model } from "./Model";
import { Motion } from "./art/Motion";
import { Rich } from "./Rich";
import type { Stage } from "./art/scene";

export function ContactLinks() {
  return (
    <div className="actions">
      <a href={chat} className="btn ink">
        <MessageCircle />
        WhatsApp us
      </a>
      <a href={"tel:" + phone} className="btn glass">
        <Phone />
        {number}
      </a>
    </div>
  );
}

export function Hero({
  kicker,
  title,
  model,
  children,
}: {
  kicker: string;
  title: React.ReactNode;
  model: Stage;
  children: React.ReactNode;
}) {
  return (
    <section className="hero inner">
      <div className="wrap intro">
        <div className="copy">
          <span className="eyebrow">
            <i />
            {kicker}
          </span>
          <h1>{title}</h1>
          {children}
        </div>
        <Model name={model} preload />
        <Motion />
      </div>
    </section>
  );
}

export function Faq({
  title,
  items,
}: {
  title: string;
  items: readonly (readonly string[])[];
}) {
  return (
    <section id="faq" className="wrap block split">
      <div className="reveal">
        <span className="kicker">FAQs</span>
        <h2>{title}</h2>
      </div>
      <div>
        {items.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={22} />
            </summary>
            <p>
              <Rich>{a}</Rich>
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Steps({ items }: { items: readonly (readonly string[])[] }) {
  return (
    <div className="steps">
      {items.map(([title, text], i) => (
        <div key={title} className="reveal">
          <b>0{i + 1}</b>
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Points({ items }: { items: readonly (string | Pair)[] }) {
  return (
    <ul className="points">
      {items.map((item) => {
        const [title, text] = typeof item === "string" ? [null, item] : item;
        return (
          <li key={text} className="reveal">
            {title && <h3>{title}</h3>}
            <p>
              <Rich>{text}</Rich>
            </p>
          </li>
        );
      })}
    </ul>
  );
}

export function Contact({
  title,
  text,
  goal,
}: {
  title: React.ReactNode;
  text: string;
  goal?: Goal;
}) {
  return (
    <section id="contact">
      <div className="wrap block split">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
          <ContactLinks />
          <Model name="finish" />
          <h3>Rooted in Ahmedabad.</h3>
          <p>
            Talk directly to our team in Gujarat. We work across India and
            overseas through calls and online meetings. Your business stays
            yours.
          </p>
        </div>
        <Enquiry goal={goal} />
      </div>
    </section>
  );
}

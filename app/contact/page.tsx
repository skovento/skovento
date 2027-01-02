import { Globe2, Mail, MessageCircle, Phone } from "lucide-react";
import { chat, email, faq, number, phone } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Enquiry } from "../Enquiry";
import { Faq, Steps } from "../Parts";
import { Motion } from "../art/Motion";
import { PageSchema } from "../Schema";
import { Shell } from "../Shell";

const page = {
  path: "/contact",
  title: "Contact Skovento | Web & Marketing Agency, Ahmedabad",
  description:
    "Call or WhatsApp Skovento on " +
    number +
    ", email us or send the enquiry form to book a free consultation about your website, SEO, ads or social media.",
};
export const metadata = pageMetadata(page.path, page.title, page.description);

const wanted = [
  "How do I get a quote?",
  "How much will my website, software or app cost?",
  "Do you take projects from outside Ahmedabad?",
  "Is there a minimum contract period?",
];
const questions = faq.filter(([question]) => wanted.includes(question));

export default function ContactPage() {
  return (
    <>
      <PageSchema
        {...page}
        name="Contact us"
        type="ContactPage"
        faq={questions}
      />
      <Shell>
        <section id="contact" className="contactPage">
          <div className="wrap block split">
            <div>
              <span className="kicker">Contact us</span>
              <h1>
                Tell us what you <em>need next.</em>
              </h1>
              <p>
                Book a free consultation about your website, software, SEO, ads
                or social media. Use whichever way is easiest for you.
              </p>
              <ul className="contactList">
                <li>
                  <Phone />
                  <a href={"tel:" + phone}>
                    <b>Call</b> +91 {number}
                  </a>
                </li>
                <li>
                  <MessageCircle />
                  <a href={chat}>
                    <b>WhatsApp</b> +91 {number}
                  </a>
                </li>
                <li>
                  <Mail />
                  <a href={"mailto:" + email}>
                    <b>Email</b> {email}
                  </a>
                </li>
                <li>
                  <Globe2 />
                  <span>
                    <b>Working with</b> Clients across India and overseas, by
                    call and online meeting
                  </span>
                </li>
              </ul>
            </div>
            <Enquiry />
          </div>
          <Motion />
        </section>
        <section className="wrap block split">
          <div className="reveal">
            <h2>What happens after you contact us</h2>
            <p>
              It helps to have your website address, if you have one, and a
              rough budget ready.
            </p>
          </div>
          <Steps
            items={[
              [
                "We talk about your goal",
                "Tell us what you sell, who buys it and what is not working today.",
              ],
              [
                "You get a written proposal",
                "It lists the scope, price and timeline, with ad spend shown separately.",
              ],
              ["You decide", "Work starts only after you approve the plan."],
            ]}
          />
        </section>
        <Faq title="Before you get in touch" items={questions} />
      </Shell>
    </>
  );
}

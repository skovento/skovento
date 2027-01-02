import {
  site,
  phone,
  email,
  description,
  faq,
  serviceGroups,
} from "@/lib/content";
import { services } from "@/lib/services";
export const dynamic = "force-static";
export function GET() {
  return new Response(
    [
      "# Skovento",
      "> " + description,
      "Based in Ahmedabad, Gujarat, India. Remote projects across India and overseas.",
      "## Services",
      ...serviceGroups.map(
        (group) =>
          "- [" +
          group.title +
          "](" +
          site +
          "/#" +
          group.id +
          ") — " +
          group.items.map((item) => item[0]).join(", "),
      ),
      ...services.map(
        (service) =>
          `- [${service.name}](${site}/${service.slug}): ${service.description}`,
      ),
      "## Company",
      `- [About us](${site}/about)\n- [Case studies](${site}/case-studies)\n- [Contact us](${site}/contact)`,
      "## [Frequently asked questions](" + site + "/#faq)",
      ...faq.map(([q, a]) => q + " " + a),
      "## Contact",
      "[Book a free consultation](" +
        site +
        "/contact) or call " +
        phone +
        " or email " +
        email,
    ].join("\n\n"),
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}

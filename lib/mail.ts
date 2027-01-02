import nodemailer from "nodemailer";
import { site } from "./content";
import type { Lead } from "./store";

const clean = (value?: string) => value?.trim() ?? "";
const list = (value?: string) =>
  clean(value)
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);

/** SMTP settings from the environment, read on each use. */
function settings() {
  return {
    host: clean(process.env.SMTP_HOST) || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT) || 465,
    user: clean(process.env.SMTP_USER),
    // Google shows an App Password in four groups. The spaces are not part of it.
    pass: clean(process.env.SMTP_PASS).replace(/\s/g, ""),
    to: list(process.env.ENQUIRY_TO),
  };
}

/** Who receives enquiries, or an empty list while email is not set up. */
export function recipients() {
  const { user, pass, to } = settings();
  return user && pass ? to : [];
}

async function send(subject: string, text: string, html?: string) {
  const { host, port, user, pass, to } = settings();
  if (!recipients().length) throw new Error("Email is not set up.");
  const local = host === "127.0.0.1";
  const transport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: !local,
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  const result = await transport.sendMail({
    from: { name: "Skovento website", address: user },
    to,
    subject,
    text,
    html,
  });
  if (result.rejected.length)
    throw new Error("Not accepted for " + result.rejected.join(", "));
}

const escape = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );

type Enquiry = Pick<
  Lead,
  "name" | "phone" | "business" | "goal" | "details" | "created"
>;

/** `saved` is false when the dashboard could not store it, so this is the only copy. */
export function sendLead(lead: Enquiry, saved: boolean) {
  const digits = lead.phone.replace(/\D/g, "");
  const time =
    new Date(lead.created).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }) + " IST";
  const rows = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Business", lead.business || "Not given"],
    ["Needs", lead.goal],
    ["Details", lead.details || "Not given"],
    ["Received", time],
  ];
  const note = saved
    ? "Saved in the dashboard: " + site + "/admin"
    : "This enquiry could not be saved in the dashboard. Keep this email.";
  // A ten-digit number is an Indian mobile number without its country code.
  const chat = "https://wa.me/" + (digits.length === 10 ? "91" : "") + digits;
  const call = "tel:" + lead.phone.replace(/[^+0-9]/g, "");
  return send(
    `New enquiry: ${lead.name.replace(/\s+/g, " ")}, ${lead.goal}`,
    rows.map(([name, value]) => name + ": " + value).join("\n") +
      `\n\nWhatsApp: ${chat}\n${note}\n`,
    `<div style="font:16px/1.5 Arial,sans-serif;color:#111216;max-width:560px">
<h2 style="margin:0 0 16px">New enquiry from the website</h2>
<table style="border-collapse:collapse;width:100%">${rows
      .map(
        ([name, value]) =>
          `<tr><td style="padding:9px 16px 9px 0;border-bottom:1px solid #ddd;color:#555;vertical-align:top">${name}</td><td style="padding:9px 0;border-bottom:1px solid #ddd;white-space:pre-wrap">${escape(value)}</td></tr>`,
      )
      .join("")}</table>
<p style="margin:22px 0"><a href="${call}" style="background:#111216;color:#fff;padding:11px 18px;border-radius:99px;text-decoration:none">Call</a>&nbsp; <a href="${chat}" style="background:#ff5410;color:#111216;padding:11px 18px;border-radius:99px;text-decoration:none">WhatsApp</a></p>
<p style="color:#555;font-size:14px">${note}</p></div>`,
  );
}

/** Sends a test and returns a message for the dashboard. */
export async function sendTest(): Promise<{ ok: boolean; text: string }> {
  try {
    await send(
      "Test from the Skovento website",
      "Enquiry emails are working. New enquiries will arrive at this address.",
    );
    return { ok: true, text: "Test sent to " + recipients().join(", ") + "." };
  } catch (error) {
    console.error("Test email failed:", error);
    const code = (error as { code?: string }).code;
    return {
      ok: false,
      text:
        code === "EAUTH"
          ? "Gmail refused the sign-in. Check SMTP_USER and use an App Password for SMTP_PASS, not the normal Gmail password."
          : "The test email was not sent. " + (error as Error).message,
    };
  }
}

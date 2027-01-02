"use server";

import { after } from "next/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { goals, statuses } from "@/lib/content";
import { recipients, sendLead, sendTest } from "@/lib/mail";
import { endSession, isAdmin, limited, query, startSession } from "@/lib/store";

const enquiry = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z
    .string()
    .trim()
    .max(26)
    .regex(/^\+?[0-9() .-]+$/)
    .refine((value) => /^\d{7,15}$/.test(value.replace(/\D/g, ""))),
  business: z.string().trim().max(140),
  goal: z.enum(goals),
  details: z.string().trim().max(2000),
  website: z.literal(""),
});

const busy = "Too many requests. Try again in 10 minutes or call us.";

export async function sendEnquiry(form: FormData) {
  const result = enquiry.safeParse(Object.fromEntries(form));
  if (!result.success)
    return "Check your name and enter a phone number with 7 to 15 digits.";
  const { name, phone, business, goal, details } = result.data;
  const lead = { name, phone, business, goal, details, created: Date.now() };
  if (await limited("submit")) return busy;
  try {
    await query(
      "INSERT INTO leads (name,phone,business,goal,details,created) VALUES (?,?,?,?,?,?)",
      name,
      phone,
      business,
      goal,
      details,
      lead.created,
    );
  } catch (error) {
    // Without working storage, the email is the only copy. Wait for it to be accepted.
    console.error("Enquiry was not saved:", error);
    try {
      await sendLead(lead, false);
      return "";
    } catch (error) {
      console.error("Enquiry email failed:", error);
      return "We couldn’t save your enquiry. Please try again or contact us by phone.";
    }
  }
  // Saved. Send the email after replying, so the visitor does not wait for Gmail.
  if (recipients().length)
    after(() =>
      sendLead(lead, true).catch((error) =>
        console.error("Enquiry email failed. It is saved in /admin:", error),
      ),
    );
  return "";
}

/** Sends a test email from the dashboard. */
export async function testMail() {
  if (!(await isAdmin())) redirect("/admin");
  return sendTest();
}

export async function login(_: string, form: FormData) {
  if (await limited("login"))
    return "Too many attempts. Try again in 10 minutes.";
  if (!(await startSession(String(form.get("password")))))
    return "Incorrect password.";
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin");
}

/** Returns whether the new status was saved. */
export async function changeStatus(lead: number, value: string) {
  if (!(await isAdmin())) redirect("/admin");
  const id = z.number().int().positive().parse(lead);
  const status = z.enum(statuses).parse(value);
  try {
    await query("UPDATE leads SET status=? WHERE id=?", status, id);
  } catch (error) {
    console.error("Status was not saved:", error);
    return false;
  }
  revalidatePath("/admin");
  return true;
}

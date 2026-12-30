"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { goals, statuses } from "@/lib/content";
import { db, limited, isAdmin, startSession, endSession } from "@/lib/store";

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

export async function sendEnquiry(form: FormData) {
  const result = enquiry.safeParse(Object.fromEntries(form));
  if (!result.success)
    return "Check your name and enter a phone number with 7 to 15 digits.";
  try {
    if (await limited("submit"))
      return "Too many requests. Try again in 10 minutes or call us.";
    const { name, phone, business, goal, details } = result.data;
    db()
      .prepare(
        "INSERT INTO leads (name,phone,business,goal,details,created) VALUES (?,?,?,?,?,?)",
      )
      .run(name, phone, business, goal, details, Date.now());
    return "";
  } catch {
    return "We couldn’t save your enquiry. Please try again or contact us by phone.";
  }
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

export async function changeStatus(form: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const id = z.coerce.number().int().positive().parse(form.get("id"));
  const status = z.enum(statuses).parse(form.get("status"));
  db().prepare("UPDATE leads SET status=? WHERE id=?").run(status, id);
  revalidatePath("/admin");
}

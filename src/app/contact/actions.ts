"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.email("Enter a valid email address"),
  subject: z.string().max(200).optional(),
  message: z.string().min(10, "Message must be at least 10 characters").max(5000),
});

export type ContactFormState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; errors: Partial<Record<keyof z.infer<typeof contactSchema>, string>> & { form?: string } };

const LIMIT = 3;
const WINDOW_MS = 60 * 60 * 1000; // 1 hour

export async function submitContact(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const ip = getClientIp(await headers());
  const rl = checkRateLimit(`contact:${ip}`, LIMIT, WINDOW_MS);
  if (!rl.allowed) {
    return {
      status: "error",
      errors: {
        form: `Too many submissions. Please try again in ${Math.ceil(rl.retryAfterSeconds / 60)} minute(s).`,
      },
    };
  }

  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject") || undefined,
    message: formData.get("message"),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: ContactFormState & { status: "error" } = {
      status: "error",
      errors: {},
    };
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as keyof z.infer<typeof contactSchema>;
      if (field) errors.errors[field] = issue.message;
    }
    return errors;
  }

  try {
    const supabase = supabaseServer();
    const { error } = await supabase.from("contact_submissions").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      subject: parsed.data.subject ?? null,
      message: parsed.data.message,
    });

    if (error) {
      console.error("[contact] Supabase insert error:", error.message);
      return { status: "error", errors: { form: "Something went wrong. Please try again." } };
    }

    return { status: "success" };
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return { status: "error", errors: { form: "Something went wrong. Please try again." } };
  }
}

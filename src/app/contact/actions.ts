"use server";

import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Enter a valid email address"),
  subject: z.string().max(200).optional(),
  message: z.string().min(10, "Message must be at least 10 characters").max(5000),
});

export type ContactFormState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; errors: Partial<Record<keyof z.infer<typeof contactSchema>, string>> & { form?: string } };

export async function submitContact(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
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

"use server";

import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";

const emailSchema = z.object({
  email: z.string().email("Enter a valid email address"),
});

export type NewsletterState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string };

export async function subscribeNewsletter(
  _prev: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const parsed = emailSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message ?? "Invalid email." };
  }

  try {
    const supabase = supabaseServer();
    const { error } = await supabase.from("newsletter_subscribers").insert({
      email: parsed.data.email,
      source: "newsletter-signup",
    });

    // 23505 = unique_violation — duplicate email; return success to prevent enumeration
    if (error && error.code !== "23505") {
      console.error("[newsletter] Supabase insert error:", error.message);
      return { status: "error", message: "Something went wrong. Please try again." };
    }

    return { status: "success" };
  } catch (err) {
    console.error("[newsletter] Unexpected error:", err);
    return { status: "error", message: "Something went wrong. Please try again." };
  }
}

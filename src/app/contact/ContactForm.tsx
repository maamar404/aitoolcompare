"use client";

import { useActionState } from "react";
import { submitContact } from "./actions";
import type { ContactFormState } from "./types";

const INITIAL_STATE: ContactFormState = { status: "idle" };

export function ContactForm() {
  const [state, action, isPending] = useActionState(submitContact, INITIAL_STATE);

  if (state.status === "success") {
    return (
      <div className="rounded-xl border border-border bg-accent-bg p-6 text-center">
        <p className="text-lg font-semibold text-success">Message sent.</p>
        <p className="mt-2 text-sm text-text-muted">
          We&apos;ll get back to you within 2 business days.
        </p>
      </div>
    );
  }

  const errors = state.status === "error" ? state.errors : {};

  return (
    <form action={action} noValidate className="space-y-5">
      {errors.form && (
        <p className="rounded-lg border border-error/30 bg-error/5 px-4 py-3 text-sm text-error" role="alert">
          {errors.form}
        </p>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field
          id="contact-name"
          name="name"
          label="Name"
          type="text"
          autoComplete="name"
          required
          error={errors.name}
        />
        <Field
          id="contact-email"
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          required
          error={errors.email}
        />
      </div>

      <Field
        id="contact-subject"
        name="subject"
        label="Subject"
        type="text"
        autoComplete="off"
        error={errors.subject}
      />

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-medium text-text"
        >
          Message <span className="text-error" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          aria-required="true"
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`w-full resize-y rounded-lg border bg-bg px-4 py-2.5 text-sm text-text placeholder:text-text-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
            errors.message ? "border-error" : "border-border"
          }`}
          placeholder="What can we help you with?"
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1 text-xs text-error" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        aria-disabled={isPending}
        className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

// ── Field helper ──────────────────────────────────────────────────────────────

function Field({
  id,
  name,
  label,
  type,
  autoComplete,
  required,
  error,
}: {
  id: string;
  name: string;
  label: string;
  type: string;
  autoComplete?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-text">
        {label}
        {required && (
          <span className="text-error ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        aria-required={required}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-lg border bg-bg px-4 py-2.5 text-sm text-text placeholder:text-text-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
          error ? "border-error" : "border-border"
        }`}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

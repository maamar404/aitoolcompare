export type ContactFormState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      errors: Partial<Record<"name" | "email" | "subject" | "message", string>> & {
        form?: string;
      };
    };

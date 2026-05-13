type Props = {
  schema: Record<string, unknown> | Record<string, unknown>[];
};

export function JsonLd({ schema }: Props) {
  return (
    <script
      type="application/ld+json"
      // dangerouslySetInnerHTML is the correct pattern for JSON-LD — content is
      // structured data we control, never user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

import type { FaqItem } from "@/types";

type Props = {
  faqs: FaqItem[];
};

export function FaqList({ faqs }: Props) {
  if (faqs.length === 0) return null;

  return (
    <section aria-labelledby="faq-heading" className="not-prose mt-10">
      <h2
        id="faq-heading"
        className="text-3xl font-semibold tracking-tight text-text mb-6"
      >
        Frequently asked questions
      </h2>
      <dl className="space-y-6">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="rounded-xl border border-border bg-bg-subtle px-5 py-4"
          >
            <dt className="font-semibold text-text">{faq.question}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-text-muted">
              {faq.answer}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

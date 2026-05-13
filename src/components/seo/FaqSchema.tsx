import { JsonLd } from "./JsonLd";
import type { FaqItem } from "@/types";

type Props = {
  faqs: FaqItem[];
};

export function FaqSchema({ faqs }: Props) {
  if (faqs.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return <JsonLd schema={schema} />;
}

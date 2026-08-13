import type { Faq } from "@/data/types";
import { JsonLd } from "./JsonLd";
import { faqJsonLd } from "@/lib/jsonld";

export function FaqBlock({ faq, title = "よくある質問" }: { faq: Faq[]; title?: string }) {
  if (faq.length === 0) return null;
  return (
    <section aria-labelledby="faq-heading" className="scroll-mt-20" id="faq">
      <JsonLd data={faqJsonLd(faq)} />
      <h2 id="faq-heading" className="mb-4 text-xl font-bold">
        {title}
      </h2>
      <div className="space-y-3">
        {faq.map((item) => (
          <details key={item.q} className="surface rounded-xl p-4">
            <summary className="cursor-pointer text-[15px] font-semibold">{item.q}</summary>
            <p className="mt-3 text-sm leading-relaxed">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

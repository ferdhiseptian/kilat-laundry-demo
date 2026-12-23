import { siteConfig } from "@/config/site";

export function Faq() {
  const { eyebrow, title, subtitle, items } = siteConfig.faq;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-[#E2E8EE] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
        <div>
          <p className="text-sm font-medium text-brand-700">{eyebrow}</p>
          <h2
            id="faq-heading"
            className="mt-2 font-display text-3xl font-semibold leading-[1.15] tracking-tight text-[#111827] sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-[#4B5563]">
            {subtitle}
          </p>
        </div>

        <div className="faq-accordion border-t border-[#E2E8EE]">
          {items.map((item) => (
            <details key={item.question}>
              <summary className="text-left text-base">{item.question}</summary>
              <div className="pb-5 pl-7 pr-2 text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

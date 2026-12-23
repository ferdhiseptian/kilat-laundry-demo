import { siteConfig } from "@/config/site";
import { SectionHeading } from "./SectionHeading";

export function ProcessSteps() {
  const { eyebrow, title, subtitle, steps } = siteConfig.process;

  return (
    <section
      id="cara-kerja"
      className="border-b border-[#E2E8EE] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />

        <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((item, idx) => (
            <li key={item.step} className="relative flex flex-col">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-700 font-display text-sm font-semibold tabular-nums text-white">
                  {item.step}
                </span>
                {idx < steps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="hidden h-px flex-1 bg-[#DCE5EC] lg:block"
                  />
                ) : null}
              </div>
              <h3 className="mt-4 text-base font-semibold text-[#111827]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

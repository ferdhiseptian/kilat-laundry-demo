import { siteConfig } from "@/config/site";
import { SectionHeading } from "./SectionHeading";

export function Advantages() {
  const { eyebrow, title, subtitle, items } = siteConfig.advantages;

  return (
    <section className="border-b border-[#E2E8EE] bg-[#F7F9FB] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />

          <div className="grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[#E2E8EE] pt-6 sm:grid-cols-2 lg:border-t-0 lg:pt-0">
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCE5EC] bg-white text-brand-700">
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#111827] sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Star } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  const { eyebrow, title, subtitle, items } = siteConfig.testimonials;

  return (
    <section
      id="testimoni"
      className="border-b border-[#E2E8EE] bg-[#F7F9FB] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />

        <div className="mt-12 grid grid-cols-1 divide-y divide-[#DCE5EC] border-y border-[#DCE5EC] md:grid-cols-3 md:divide-x md:divide-y-0">
          {items.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex flex-col py-8 md:px-7 md:py-9 md:first:pl-0 md:last:pr-0"
            >
              <div
                className="flex items-center gap-0.5 text-accent-600"
                role="img"
                aria-label={`Penilaian ${testimonial.rating} dari 5 bintang`}
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className={`h-4 w-4 ${
                      index < testimonial.rating
                        ? "fill-current"
                        : "text-[#CBD5E1]"
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-[#374151] sm:text-[15px]">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-700 text-xs font-semibold text-white"
                >
                  {testimonial.initials}
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-semibold text-[#111827]">
                    {testimonial.name}
                  </span>
                  <span className="text-xs text-[#6B7280]">
                    {testimonial.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

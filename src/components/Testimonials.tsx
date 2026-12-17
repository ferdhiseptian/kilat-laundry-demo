import { Quote, Star } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  const { eyebrow, title, subtitle, items } = siteConfig.testimonials;

  return (
    <section
      id="testimoni"
      className="relative overflow-hidden bg-linear-to-b from-brand-50/70 via-slate-50 to-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 md:grid-cols-3 lg:gap-6">
          {items.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="reveal relative flex flex-col rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_2px_16px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-600/10 sm:p-7"
            >
              <Quote
                className="absolute right-6 top-6 h-8 w-8 text-brand-100"
                aria-hidden="true"
              />

              <div
                className="flex items-center gap-1 text-accent-400"
                role="img"
                aria-label={`Rating ${testimonial.rating} dari 5 bintang`}
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className={`h-4 w-4 ${
                      index < testimonial.rating ? "fill-current" : "text-slate-200"
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-brand-500 to-brand-700 text-sm font-extrabold text-white shadow-sm"
                >
                  {testimonial.initials}
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-bold text-slate-900">
                    {testimonial.name}
                  </span>
                  <span className="text-xs text-slate-500">{testimonial.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

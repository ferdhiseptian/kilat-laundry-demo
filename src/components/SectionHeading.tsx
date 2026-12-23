type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`max-w-[65ch] ${isCenter ? "mx-auto text-center" : ""} ${className}`}
    >
      {eyebrow ? (
        <p className="text-sm font-medium text-brand-700">{eyebrow}</p>
      ) : null}
      <h2 className="mt-2 font-display text-3xl font-semibold leading-[1.15] tracking-tight text-[#111827] sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <div
        className={`flex items-center gap-3 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="grid h-6 min-w-6 place-items-center rounded-md border border-acid/30 bg-acid/10 px-1.5 font-mono text-[0.62rem] font-medium text-acid">
          {index}
        </span>
        <span className="eyebrow">{eyebrow}</span>
        <span className="h-px w-10 bg-gradient-to-r from-white/25 to-transparent" />
      </div>
      <h2 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.25rem)] font-medium leading-[1.04] tracking-[-0.035em] text-white text-balance">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-[0.98rem] leading-relaxed text-slate-400/90 sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}

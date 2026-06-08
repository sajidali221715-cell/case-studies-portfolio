import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  children
}: SectionHeadingProps) {
  return (
    <Reveal className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.26em] text-cyan">
          {eyebrow}
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 text-base leading-7 text-slate-300 md:text-lg">
            {description}
          </p>
        ) : null}
      </div>
      {children}
    </Reveal>
  );
}

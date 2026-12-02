import type { ReactNode } from "react";
import { Eyebrow } from "@/components/riso-graphics";
import { cn } from "@/lib/utils";
import type { Tone } from "@/lib/tone";

const toneBg: Record<string, string> = {
  cyan: "bg-riso-cyan",
  magenta: "bg-riso-magenta",
  yellow: "bg-riso-yellow",
  paper: "bg-riso-paper",
  green: "bg-riso-green",
  orange: "bg-riso-orange",
  purple: "bg-riso-purple",
  navy: "bg-riso-navy",
};

type Surface = "paper" | "solid";

export function PageHero({
  eyebrow,
  title,
  intro,
  tone = "cyan",
  surface = "paper",
  textured = true,
  asideBackdrop = true,
  children,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: Tone;
  surface?: Surface;
  textured?: boolean;
  asideBackdrop?: boolean;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  const solid = surface === "solid";
  const bg = toneBg[tone] ?? toneBg.cyan;
  const eyebrowTone: Tone = solid ? "navy" : tone === "yellow" ? "magenta" : tone;

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-riso-ink/15 text-riso-ink",
        solid ? cn(bg, textured && "riso-texture") : "bg-riso-paper",
      )}
    >
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <Eyebrow tone={eyebrowTone}>{eyebrow}</Eyebrow>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.15rem,4.6vw,3.7rem)] font-bold leading-[1.08] tracking-[-0.02em]">
            {title}
          </h1>
          {intro ? (
            <div
              className={cn(
                "mt-5 max-w-2xl space-y-3 text-[15px] leading-relaxed md:text-base",
                solid ? "text-riso-ink" : "text-riso-ink/70",
              )}
            >
              {intro}
            </div>
          ) : null}
          {children ? <div className="mt-7">{children}</div> : null}
        </div>
        {aside ? (
          <div className="relative">
            {!solid && asideBackdrop ? (
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -right-4 -top-4 h-full w-full rounded-[2rem_1rem_2rem_1rem] riso-texture",
                  bg,
                )}
              />
            ) : null}
            <div className="relative">{aside}</div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

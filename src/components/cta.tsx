import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "navy" | "green" | "yellow" | "cyan" | "magenta" | "orange" | "paper" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  navy: "bg-riso-navy text-riso-paper hover:bg-riso-ink",
  green: "bg-riso-green text-riso-ink hover:bg-riso-ink hover:text-riso-paper",
  yellow: "bg-riso-yellow text-riso-ink hover:bg-riso-orange",
  cyan: "bg-riso-cyan text-riso-ink hover:bg-riso-navy hover:text-riso-paper",
  magenta: "bg-riso-magenta text-riso-ink hover:bg-riso-maroon hover:text-riso-paper",
  orange: "bg-riso-orange text-riso-ink hover:bg-riso-yellow",
  paper: "border border-riso-ink/10 bg-riso-paper text-riso-ink hover:bg-riso-ink hover:text-riso-paper",
  outline: "border border-riso-paper/45 text-riso-paper hover:bg-riso-paper hover:text-riso-ink",
  ghost: "border border-riso-ink/20 text-riso-ink hover:border-riso-ink hover:bg-riso-ink hover:text-riso-paper",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

type CtaProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  icon?: boolean;
  external?: boolean;
  ariaLabel?: string;
};

export function Cta({
  href,
  children,
  variant = "navy",
  size = "md",
  className,
  icon = false,
  external,
  ariaLabel,
}: CtaProps) {
  const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);
  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {icon ? (
        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      ) : null}
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        aria-label={ariaLabel}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={classes}>
      {content}
    </Link>
  );
}

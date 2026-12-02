import { cn } from "@/lib/utils";

export type Tone =
  | "cyan"
  | "magenta"
  | "yellow"
  | "paper"
  | "green"
  | "purple"
  | "orange"
  | "navy"
  | "maroon"
  | "ink";

export const toneBackground: Record<Tone, string> = {
  cyan: "bg-riso-cyan",
  magenta: "bg-riso-magenta",
  yellow: "bg-riso-yellow",
  paper: "bg-riso-paper",
  green: "bg-riso-green",
  purple: "bg-riso-purple",
  orange: "bg-riso-orange",
  navy: "bg-riso-navy",
  maroon: "bg-riso-maroon",
  ink: "bg-riso-ink",
};

export const toneTextOn: Record<Tone, string> = {
  cyan: "text-riso-ink",
  magenta: "text-riso-ink",
  yellow: "text-riso-ink",
  paper: "text-riso-ink",
  green: "text-riso-paper",
  purple: "text-riso-paper",
  orange: "text-riso-ink",
  navy: "text-riso-paper",
  maroon: "text-riso-paper",
  ink: "text-riso-paper",
};

export const toneBorder: Record<Tone, string> = {
  cyan: "border-riso-cyan",
  magenta: "border-riso-magenta",
  yellow: "border-riso-yellow",
  paper: "border-riso-paper",
  green: "border-riso-green",
  purple: "border-riso-purple",
  orange: "border-riso-orange",
  navy: "border-riso-navy",
  maroon: "border-riso-maroon",
  ink: "border-riso-ink",
};

export function toneBlock(tone: Tone, className?: string) {
  return cn(toneBackground[tone], toneTextOn[tone], className);
}

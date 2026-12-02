import { cn } from "@/lib/utils";
import type { Tone } from "@/lib/tone";

const dotTone: Record<string, string> = {
  cyan: "bg-riso-cyan",
  magenta: "bg-riso-magenta",
  yellow: "bg-riso-yellow",
  paper: "bg-riso-paper",
  green: "bg-riso-green",
  orange: "bg-riso-orange",
  purple: "bg-riso-purple",
  navy: "bg-riso-navy",
  maroon: "bg-riso-maroon",
};

/** Etiqueta pequena, em caixa natural, com um ponto de cor da paleta. */
export function Eyebrow({
  children,
  tone = "cyan",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <p className={cn("inline-flex items-center gap-2 text-sm font-medium", className)}>
      <span aria-hidden="true" className={cn("inline-block h-1.5 w-1.5 rounded-full", dotTone[tone] ?? dotTone.cyan)} />
      {children}
    </p>
  );
}

/** Formas cromáticas sobrepostas, inspiradas na mistura de tintas. Decorativo. */
export function CmykCircles({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative aspect-square w-full max-w-[340px]", className)}>
      <div className="absolute left-[4%] top-[8%] h-[62%] w-[62%] rounded-full bg-riso-cyan mix-blend-multiply" />
      <div className="absolute right-[2%] top-[16%] h-[58%] w-[58%] rounded-full bg-riso-magenta mix-blend-multiply" />
      <div className="absolute bottom-[6%] left-[20%] h-[56%] w-[56%] rounded-full bg-riso-yellow mix-blend-multiply" />
    </div>
  );
}

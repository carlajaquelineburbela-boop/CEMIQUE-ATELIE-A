import { Info } from "lucide-react";
import { demo } from "@/data/cemique";
import { cn } from "@/lib/utils";

export function DemoNotice({
  text = demo.scheduleNote,
  className,
  compact = false,
}: {
  text?: string;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-2xl border border-riso-ink/15 border-l-4 border-l-riso-cyan bg-riso-paper text-riso-ink",
        compact ? "px-3.5 py-2.5" : "px-4 py-3.5",
        className,
      )}
      role="note"
    >
      <Info className="mt-0.5 shrink-0 text-riso-ink/70" aria-hidden="true" />
      <p className={cn("leading-relaxed text-riso-ink/75", compact ? "text-xs" : "text-[13px]")}>
        <span className="font-medium text-riso-ink">{demo.label}.</span>{" "}
        <span>{text}</span>
      </p>
    </div>
  );
}

export function ProvisionalTag({ children }: { children: React.ReactNode; tone?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-riso-ink/15 bg-riso-paper px-2 py-0.5 text-[11px] font-medium text-riso-ink/70">
      {children}
    </span>
  );
}

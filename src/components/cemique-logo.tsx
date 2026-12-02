import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Logo oficial do CEMIQUE.
 * O arquivo (creme, com o fundo removido) nunca é redesenhado, distorcido ou
 * recolorido. Aplique sempre sobre uma superfície escura ou colorida que
 * garanta contraste; não adicione uma caixa ou moldura ao redor da marca.
 */
export function CemiqueLogo({
  className,
  imageClassName = "h-10 w-auto",
  priority = false,
}: {
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}) {
  return (
    <span className={cn("inline-flex shrink-0 items-center justify-center", className)}>
      <Image
        src="/images/logo-cemique.png"
        alt="CEMIQUE Ateliê"
        width={340}
        height={174}
        priority={priority}
        sizes="180px"
        className={cn("w-auto", imageClassName)}
      />
    </span>
  );
}

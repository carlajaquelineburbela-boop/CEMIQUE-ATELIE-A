import { CalendarDays, Paintbrush, Palette, Scissors } from "lucide-react";
import { Cta } from "@/components/cta";
import { PageHero } from "@/components/page-hero";
import { ProgramacaoExplorer } from "@/components/programacao-explorer";
import { fallbackLng } from "@/i18n/util";
import { getT } from "@/i18n/server";
import { buildPageMetadata } from "@/seo/metadata";

export async function generateMetadata() {
  const t = await getT(fallbackLng);
  return buildPageMetadata({
    routeId: "programacao",
    lang: fallbackLng,
    defaults: { title: t("seo.programacao.title"), description: t("seo.programacao.description") },
    file: "src/app/(root)/programacao/page.tsx",
  });
}

const calendarDays = Array.from({ length: 28 }, (_, index) => index + 1);

export default function ProgramacaoPage() {
  return (
    <>
      <PageHero
        eyebrow="Programação e inscrições"
        title={<>Escolha sua próxima experiência.</>}
        intro={
          <p>
            Confira nossa programação de oficinas e eventos mensais, reserve um tempo para a
            criatividade e venha criar com a gente.
          </p>
        }
        tone="cyan"
        surface="solid"
        textured={false}
        aside={
          <div
            aria-hidden="true"
            className="relative mx-auto h-[320px] w-full max-w-[370px]"
          >
            <div className="absolute left-0 top-5 w-[58%] -rotate-6 border border-riso-ink/20 bg-riso-paper p-4 shadow-[0.35rem_0.45rem_0_rgba(16,24,40,0.16)]">
              <div className="flex items-center justify-between">
                <CalendarDays className="h-6 w-6" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">Dez 2026</span>
              </div>
              <div className="mt-3 grid grid-cols-7 gap-1">
                {calendarDays.map((day) => (
                  <span
                    key={day}
                    className={
                      day === 12
                        ? "flex h-4 items-center justify-center bg-riso-magenta text-[8px] font-semibold"
                        : "flex h-4 items-center justify-center text-[8px] text-riso-ink/55"
                    }
                  >
                    {day}
                  </span>
                ))}
              </div>
              <div className="mt-2 flex items-center gap-1.5 border-t border-riso-ink/15 pt-2">
                <span className="h-1.5 w-1.5 rounded-full bg-riso-magenta" />
                <span className="text-[9px] font-medium">Pintando por aí</span>
              </div>
            </div>

            <div className="absolute right-0 top-0 w-[39%] rotate-6 bg-riso-magenta p-4 shadow-[0.3rem_0.4rem_0_rgba(16,24,40,0.18)]">
              <Paintbrush className="h-8 w-8" />
              <div className="mt-4 space-y-1.5">
                <span className="block h-1.5 w-full bg-riso-ink/80" />
                <span className="block h-1.5 w-4/5 bg-riso-ink/55" />
                <span className="block h-1.5 w-2/3 bg-riso-ink/35" />
              </div>
            </div>

            <div className="absolute bottom-0 right-1 w-[55%] -rotate-2 border border-riso-ink/20 bg-riso-yellow p-4 shadow-[0.35rem_0.45rem_0_rgba(16,24,40,0.16)]">
              <Palette className="h-7 w-7" />
              <div className="mt-3 flex gap-1.5">
                <span className="h-6 w-6 bg-riso-cyan" />
                <span className="h-6 w-6 bg-riso-magenta" />
                <span className="h-6 w-6 bg-riso-green" />
                <span className="h-6 w-6 border border-riso-ink/20 bg-riso-paper" />
              </div>
              <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.14em]">
                Cores e papéis
              </p>
            </div>

            <div className="absolute bottom-20 left-0 h-16 w-32 rotate-3 bg-riso-cyan p-3 shadow-[0.25rem_0.35rem_0_rgba(16,24,40,0.14)]">
              <Scissors className="h-5 w-5" />
              <span className="mt-2 block h-1 w-20 bg-riso-ink/70" />
              <span className="mt-1 block h-1 w-14 bg-riso-ink/40" />
            </div>

            <span className="absolute left-[63%] top-[44%] block h-2.5 w-2.5 rounded-full border-2 border-riso-ink/60" />
            <span className="absolute bottom-2 left-4 block h-2 w-2 bg-riso-ink/70" />
            <span className="absolute right-1 top-[80%] block h-14 w-1.5 rotate-12 bg-riso-ink/25" />
          </div>
        }
      >
        <Cta href="#agenda" variant="ghost" size="md">
          Explorar programação
        </Cta>
      </PageHero>

      <div id="agenda" className="scroll-mt-24">
        <ProgramacaoExplorer />
      </div>
    </>
  );
}

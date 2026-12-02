import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { EnterPreviewInstrumentation } from "@/enter/preview-instrumentation";
import { CemiqueLogo } from "@/components/cemique-logo";
import { getT } from "@/i18n/server";
import { fallbackLng, getLanguageDirection, languagePath } from "@/i18n/util";
import { fontVariables } from "@/lib/fonts";

// Exported as dist/404.html: Cloudflare Pages serves it with a real 404 for
// every unknown URL.
export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: true },
};

export default async function GlobalNotFound() {
  const t = await getT(fallbackLng);
  const home = languagePath(fallbackLng, "/");
  const programacao = languagePath(fallbackLng, "/programacao");

  return (
    <html lang={fallbackLng} dir={getLanguageDirection(fallbackLng)} className={fontVariables}>
      <head>
        <EnterPreviewInstrumentation lang={fallbackLng} />
      </head>
      <body className="bg-riso-paper text-riso-ink">
        <header className="bg-riso-navy px-5 py-4 md:px-8">
          <div className="mx-auto max-w-6xl">
            <Link href={home} aria-label={t("common.appName")} className="inline-flex">
              <CemiqueLogo imageClassName="h-10 w-auto" priority />
            </Link>
          </div>
        </header>

        <main className="relative flex min-h-[calc(100vh-76px)] items-center overflow-hidden px-5 py-16 md:px-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 top-10 h-64 w-64 rounded-full bg-riso-cyan riso-texture md:h-80 md:w-80"
          />
          <div className="relative mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="text-[clamp(4rem,12vw,8rem)] font-bold leading-[0.9] tracking-[-0.04em]">
                404
              </p>
              <h1 className="mt-4 text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.12] tracking-[-0.02em]">
                {t("notFound.title")}
              </h1>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-riso-ink/75">
                {t("notFound.description")}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={home}
                  className="inline-flex items-center rounded-full bg-riso-navy px-5 py-2.5 text-sm font-medium text-riso-paper transition-colors hover:bg-riso-ink"
                >
                  {t("notFound.actions.backHome")}
                </Link>
                <Link
                  href={programacao}
                  className="inline-flex items-center rounded-full bg-riso-yellow px-5 py-2.5 text-sm font-medium text-riso-ink transition-colors hover:bg-riso-paper"
                >
                  Ver programação
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm">
              <div aria-hidden="true" className="absolute -left-3 -top-3 h-full w-full rounded-3xl bg-riso-magenta riso-texture" />
              <div className="relative rounded-3xl border border-riso-ink/15 bg-riso-paper p-7 shadow-soft">
                <p className="text-sm font-medium text-riso-ink/70">O que fazer agora</p>
                <p className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.02em]">
                  Volte ao início ou veja a programação.
                </p>
                <div className="mt-6 flex gap-2" aria-hidden="true">
                  <span className="h-2 w-10 rounded-full bg-riso-cyan" />
                  <span className="h-2 w-10 rounded-full bg-riso-magenta" />
                  <span className="h-2 w-10 rounded-full bg-riso-yellow" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-riso-ink/75">
                  Se o link estiver correto, a página pode ter sido movida.
                </p>
              </div>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}

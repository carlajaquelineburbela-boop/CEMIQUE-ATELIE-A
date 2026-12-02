import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { CemiqueLogo } from "@/components/cemique-logo";
import { MobileNav } from "@/components/mobile-nav";
import { navigation, whatsappHref } from "@/data/cemique";
import { getT } from "@/i18n/server";
import { languagePath } from "@/i18n/util";

type SiteHeaderProps = {
  lang: string;
};

export async function SiteHeader({ lang }: SiteHeaderProps) {
  const t = await getT(lang);
  const home = languagePath(lang, "/");
  const enrollHref = languagePath(lang, "/inscricao");
  const whatsapp = whatsappHref();
  const items = navigation.map((item) => ({
    label: t(item.key),
    href: item.href.startsWith("#") ? item.href : languagePath(lang, item.href),
  }));

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-riso-yellow focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-riso-ink focus:outline-none"
      >
        {t("nav.skip")}
      </a>

      <header className="sticky top-0 z-40 border-b border-riso-paper/15 bg-riso-navy text-riso-paper shadow-[0_14px_30px_-24px_rgba(0,0,0,0.7)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-8">
          <Link
            href={home}
            aria-label={`${t("common.appName")} — ${t("nav.home")}`}
            className="focus-visible:outline-riso-yellow"
          >
            <CemiqueLogo priority imageClassName="h-10 w-auto sm:h-11" />
          </Link>

          <nav aria-label={t("nav.label")} className="hidden items-center gap-7 lg:flex">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap font-medium text-sm text-riso-paper transition-colors hover:text-riso-yellow"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={whatsapp ?? "#contato"}
              target={whatsapp ? "_blank" : undefined}
              rel={whatsapp ? "noreferrer" : undefined}
              className="hidden items-center gap-1.5 font-medium text-sm text-riso-paper transition-colors hover:text-riso-yellow sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
            <Link
              href={enrollHref}
              className="hidden rounded-full bg-riso-yellow px-5 py-2.5 font-medium text-sm text-riso-ink transition-colors hover:bg-riso-paper sm:inline-flex"
            >
              {t("nav.enroll")}
            </Link>
            <MobileNav
              items={items}
              enrollLabel={t("nav.enroll")}
              enrollHref={enrollHref}
              contactLabel={t("cta.whatsapp")}
              contactHref={whatsapp ?? "#contato"}
              menuLabel={t("nav.menu")}
              closeLabel={t("nav.close")}
              appName={t("common.appName")}
            />
          </div>
        </div>
      </header>
    </>
  );
}

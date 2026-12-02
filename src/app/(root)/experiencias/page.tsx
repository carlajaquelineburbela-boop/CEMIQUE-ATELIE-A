import { ExperienciasContent } from "@/components/experiencias-content";
import { fallbackLng } from "@/i18n/util";
import { getT } from "@/i18n/server";
import { buildPageMetadata } from "@/seo/metadata";

export async function generateMetadata() {
  const t = await getT(fallbackLng);
  return buildPageMetadata({
    routeId: "experiencias",
    lang: fallbackLng,
    defaults: { title: t("seo.experiencias.title"), description: t("seo.experiencias.description") },
    file: "src/app/(root)/experiencias/page.tsx",
  });
}

export default function ExperienciasPage() {
  return <ExperienciasContent lang={fallbackLng} />;
}

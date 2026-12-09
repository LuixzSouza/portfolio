import { getPageMeta } from "@/content/pageMeta";
import { getDictionary } from "@/content/dictionaries";
import type { Metadata } from "next";
import { WorkGrid } from "@/components/sections/WorkGrid"
import { SectionFooter } from "@/components/sections/Footer";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/JsonLd";
import type { Lang } from "@/lib/locales";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang = locale as Lang;
  return pageMetadata({
    ...getPageMeta("work", lang),
    path: "/work",
    locale: lang,
  });
}

export default async function Work({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    return (
        <>
            <Breadcrumbs items={[{ name: getDictionary(locale as Lang).nav.work, path: "/work" }]} locale={locale as Lang} />
            <main id="conteudo">
                <WorkGrid/>
            </main>
            <SectionFooter />
        </>
    )
}
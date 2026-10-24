import { getPageMeta } from "@/content/pageMeta";
import { getDictionary } from "@/content/dictionaries";
// Componentes
import { AboutHero } from "@/components/sections/AboutHero"
import { Story } from "@/components/sections/Story"
import { Timeline } from "@/components/sections/Timeline"
import { Skills } from "@/components/sections/Skills"
import { PersonalGallery } from "@/components/sections/PersonalGallery"
import { VideoStory } from "@/components/sections/VideoStory"
import { Certificates } from "@/components/sections/Certificates"
import { Testimonials } from "@/components/sections/Testimonials"
import type { Metadata } from "next";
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
    ...getPageMeta("about", lang),
    path: "/about",
    locale: lang,
  });
}

export default async function About({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    return (
        <>
            <Breadcrumbs items={[{ name: getDictionary(locale as Lang).nav.about, path: "/about" }]} locale={locale as Lang} />
            <main id="conteudo">
                <AboutHero/>
                <Story/>
                <Timeline/>
                <PersonalGallery/>
                <VideoStory/>
                <Skills/>
                <Certificates/>
                <Testimonials/>
            </main>
            <SectionFooter/>
        </>
    )
}
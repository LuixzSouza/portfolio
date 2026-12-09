import { getPageMeta } from "@/content/pageMeta";
import { getDictionary } from "@/content/dictionaries";
import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm"
import { SectionFooter } from "@/components/sections/Footer"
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
    ...getPageMeta("contact", lang),
    path: "/contact",
    locale: lang,
  });
}

export default async function Contact({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <Breadcrumbs items={[{ name: getDictionary(locale as Lang).nav.contact, path: "/contact" }]} locale={locale as Lang} />
      <main id="conteudo">
        <ContactForm/>
      </main>
      <SectionFooter/>
    </>
  );
}

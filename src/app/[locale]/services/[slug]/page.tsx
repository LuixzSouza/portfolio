import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { SectionFooter } from "@/components/sections/Footer";
import { JsonLd, Breadcrumbs } from "@/components/seo/JsonLd";
import { getService, serviceSlugs, type ServiceRelatedProject } from "@/data/services";
import { projetos, caseStudySlugs } from "@/data/projects";
import { slugify } from "@/lib/slug";
import { pickText } from "@/lib/i18n";
import { pageMetadata, SITE, localizedPath } from "@/lib/seo";
import type { Lang } from "@/lib/locales";

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const lang = locale as Lang;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: pickText(service.metaTitle, lang),
    description: pickText(service.metaDescription, lang),
    path: `/services/${slug}`,
    locale: lang,
    image: `/og/service-${slug}.jpg`,
    imageAlt: pickText(service.title, lang),
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const lang = locale as Lang;
  const service = getService(slug);
  if (!service) notFound();

  const url = `${SITE.url}${localizedPath(`/services/${slug}`, lang)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: pickText(service.title, lang),
    serviceType: pickText(service.title, lang),
    description: pickText(service.intro, lang),
    url,
    image: `${SITE.url}${service.image}`,
    areaServed: { "@type": "Country", name: "Brazil" },
    availableLanguage: ["pt-BR", "en"],
    provider: {
      "@type": "Person",
      name: SITE.fullName,
      url: SITE.url,
      jobTitle: SITE.jobTitle,
    },
  };

  // Índice enxuto de projetos (texto já no idioma da página), montado no servidor:
  // o cliente resolve os IDs do serviço (do banco ou do estático) sem carregar
  // o arquivo inteiro de projetos.
  const projectIndex: ServiceRelatedProject[] = projetos.map((p) => ({
    id: p.id,
    nome: p.nome,
    imagem: p.imagem,
    descricao: p.descricao ? pickText(p.descricao, lang) : undefined,
    tecnologiasPrincipais: p.tecnologiasPrincipais,
    path: caseStudySlugs.includes(p.id) ? `/work/case/${p.id}` : `/project?id=${slugify(p.nome)}`,
  }));
  const projectTechs = [...new Set(projetos.flatMap((p) => p.tecnologias.map((t) => t.toLowerCase())))];

  return (
    <>
      <JsonLd data={jsonLd} />
      {service.faq && service.faq.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: service.faq.map((f) => ({
              "@type": "Question",
              name: pickText(f.q, lang),
              acceptedAnswer: { "@type": "Answer", text: pickText(f.a, lang) },
            })),
          }}
        />
      )}
      <Breadcrumbs items={[{ name: pickText(service.title, lang), path: `/services/${slug}` }]} locale={lang} />
      <main id="conteudo">
        <ServiceDetail slug={slug} projectIndex={projectIndex} projectTechs={projectTechs} />
      </main>
      <SectionFooter />
    </>
  );
}

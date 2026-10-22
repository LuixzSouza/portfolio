import { pickText, type LocalizedText } from "@/lib/i18n";
import type { Lang } from "@/lib/locales";

/** Metadata (title/description/OG) das páginas estáticas. pt/en; demais idiomas caem no en. */
interface PageMetaCopy {
  title: LocalizedText;
  description: LocalizedText;
  ogTitle: LocalizedText;
  ogDescription: LocalizedText;
}

const pageMeta = {
  home: {
    title: { pt: "Luiz Souza | Desenvolvedor Front-End | Portfólio", en: "Luiz Souza | Front-End Developer | Portfolio" },
    description: {
      pt: "Conheça o portfólio de Luiz Antônio de Souza, desenvolvedor front-end especializado em criar soluções modernas e eficientes para a web com Next.js e React.",
      en: "The portfolio of Luiz Antônio de Souza, a front-end developer building modern, efficient web solutions with Next.js and React.",
    },
    ogTitle: { pt: "Luiz Antônio de Souza | Portfólio Profissional", en: "Luiz Antônio de Souza | Professional Portfolio" },
    ogDescription: {
      pt: "Explore projetos, habilidades e a trajetória de Luiz Souza no desenvolvimento web.",
      en: "Explore Luiz Souza's projects, skills and journey in web development.",
    },
  },
  about: {
    title: { pt: "Sobre Luiz Souza | Desenvolvedor Front-End", en: "About Luiz Souza | Front-End Developer" },
    description: {
      pt: "Descubra a trajetória de Luiz Antônio de Souza, um desenvolvedor front-end apaixonado por criar soluções web modernas e impactantes.",
      en: "The journey of Luiz Antônio de Souza, a front-end developer passionate about building modern, impactful web solutions.",
    },
    ogTitle: { pt: "Conheça Luiz Souza | Desenvolvedor Front-End", en: "Meet Luiz Souza | Front-End Developer" },
    ogDescription: {
      pt: "Saiba mais sobre a história e a experiência de Luiz Souza no desenvolvimento de soluções digitais de alta qualidade.",
      en: "Learn about Luiz Souza's story and experience building high-quality digital products.",
    },
  },
  work: {
    title: { pt: "Projetos Desenvolvidos por Luiz Souza | Desenvolvedor Front-End", en: "Projects by Luiz Souza | Front-End Developer" },
    description: {
      pt: "Confira os projetos web desenvolvidos por Luiz Antônio de Souza, utilizando tecnologias modernas e eficientes para solucionar problemas do mundo digital.",
      en: "Web projects built by Luiz Antônio de Souza with modern, efficient technologies to solve real-world digital problems.",
    },
    ogTitle: { pt: "Projetos de Luiz Souza | Front-End Developer", en: "Luiz Souza's Projects | Front-End Developer" },
    ogDescription: {
      pt: "Conheça os projetos criados por Luiz Souza e veja como ele pode ajudar seu negócio com soluções digitais eficientes.",
      en: "Explore the projects built by Luiz Souza — from product front-ends to systems and e-commerce in production.",
    },
  },
  contact: {
    title: { pt: "Entre em Contato com Luiz Souza | Desenvolvedor Front-End", en: "Contact Luiz Souza | Front-End Developer" },
    description: {
      pt: "Fale com Luiz Antônio de Souza para contratação, serviços ou parcerias. Especialista em desenvolvimento web e soluções digitais modernas.",
      en: "Talk to Luiz Antônio de Souza about hiring, services or partnerships. Web development and modern digital solutions.",
    },
    ogTitle: { pt: "Contato com Luiz Souza | Desenvolvedor Front-End", en: "Contact Luiz Souza | Front-End Developer" },
    ogDescription: {
      pt: "Entre em contato com Luiz Souza para discutir projetos ou parcerias na área de desenvolvimento web.",
      en: "Reach out to Luiz Souza to discuss projects or partnerships in web development.",
    },
  },
} satisfies Record<string, PageMetaCopy>;

export function getPageMeta(page: keyof typeof pageMeta, lang: Lang) {
  const m: PageMetaCopy = pageMeta[page];
  return {
    title: pickText(m.title, lang),
    description: pickText(m.description, lang),
    ogTitle: pickText(m.ogTitle, lang),
    ogDescription: pickText(m.ogDescription, lang),
  };
}

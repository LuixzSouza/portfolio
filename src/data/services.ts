import type { LocalizedText } from "@/lib/i18n";

// Conteúdo pt/en; os demais idiomas caem no fallback (en → pt) via pickText.

export interface ServiceStep {
  title: LocalizedText;
  desc: LocalizedText;
}

export interface ServiceHighlight {
  /** Valor curto em destaque (ex.: "Offline", "A11y"). */
  value: LocalizedText;
  label: LocalizedText;
}

export interface ServiceStackGroup {
  label: LocalizedText;
  items: string[];
}

export interface ServiceFaq {
  q: LocalizedText;
  a: LocalizedText;
}

export interface ServiceDetailData {
  slug: string;
  n: string;
  image: string;
  /** Cor de acento (hex) — toque distinto por serviço, sem fugir do design. */
  accent: string;
  title: LocalizedText;
  tagline: LocalizedText;
  intro: LocalizedText;
  forWho: LocalizedText;
  process: ServiceStep[];
  includes: LocalizedText[];
  tags: string[];
  metaTitle: LocalizedText;
  metaDescription: LocalizedText;
  /** Campos editoriais (ainda só no estático; a API não os traz — ver useServices). */
  highlights?: ServiceHighlight[];
  stack?: ServiceStackGroup[];
  /** IDs de @/data/projects que comprovam o serviço. */
  projects?: string[];
  faq?: ServiceFaq[];
}

/** Resumo de projeto p/ o detalhe do serviço — montado no servidor (page.tsx). */
export interface ServiceRelatedProject {
  id: string;
  nome: string;
  imagem?: string;
  descricao?: LocalizedText;
  tecnologiasPrincipais: string[];
  /** Caminho sem idioma (case ou /project?id=). */
  path: string;
}

export const services: ServiceDetailData[] = [
  {
    slug: "sites",
    n: "01",
    image: "/services/sites.webp",
    accent: "#5B8DEF",
    title: { pt: "Front-end & Interfaces", en: "Front-end & Interfaces" },
    tagline: {
      pt: "Interfaces rápidas, acessíveis e bem construídas — do componente ao deploy.",
      en: "Fast, accessible, well-built interfaces — from component to deploy.",
    },
    intro: {
      pt: "Transformo design em interface de verdade: componentes reutilizáveis, performance medida (Core Web Vitals), acessibilidade e SEO técnico. Construo com React e Next.js, em TypeScript, com foco em código limpo e fácil de manter — de landing pages institucionais a front-ends de produto com i18n, animações e testes automatizados.",
      en: "I turn design into real interfaces: reusable components, measured performance (Core Web Vitals), accessibility and technical SEO. Built with React and Next.js in TypeScript, focused on clean, maintainable code — from institutional landing pages to product front-ends with i18n, motion and automated tests.",
    },
    forWho: {
      pt: "Onde eu mais agrego: times de produto que precisam de um front-end sólido, rápido e fácil de manter — do MVP ao site em escala.",
      en: "Where I add the most value: product teams that need a solid, fast and maintainable front-end — from MVP to production-scale sites.",
    },
    highlights: [
      { value: { pt: "Core Web Vitals", en: "Core Web Vitals" }, label: { pt: "performance medida com Lighthouse, não no achismo", en: "performance measured with Lighthouse, not guessed" } },
      { value: { pt: "A11y", en: "A11y" }, label: { pt: "navegação por teclado, foco visível e checagem com axe", en: "keyboard navigation, visible focus and axe checks" } },
      { value: { pt: "i18n", en: "i18n" }, label: { pt: "sites multi-idioma com rotas e SEO por locale", en: "multi-language sites with per-locale routes and SEO" } },
    ],
    process: [
      {
        title: { pt: "Entendimento", en: "Discovery" },
        desc: {
          pt: "Leio o design (ou o problema), alinho objetivos, público e métricas de sucesso e quebro o trabalho em entregas pequenas.",
          en: "I study the design (or the problem), align goals, audience and success metrics, and split the work into small deliverables.",
        },
      },
      {
        title: { pt: "Componentização", en: "Components" },
        desc: {
          pt: "Monto o design system: tokens, tipografia e componentes tipados e reutilizáveis — a base que mantém a interface consistente.",
          en: "I set up the design system: tokens, typography and typed, reusable components — the base that keeps the UI consistent.",
        },
      },
      {
        title: { pt: "Desenvolvimento", en: "Build" },
        desc: {
          pt: "Construo as telas em Next.js + TypeScript: responsivas, acessíveis, com animações sutis, SEO técnico e dados estruturados.",
          en: "I build the screens in Next.js + TypeScript: responsive, accessible, with subtle motion, technical SEO and structured data.",
        },
      },
      {
        title: { pt: "Qualidade & deploy", en: "Quality & deploy" },
        desc: {
          pt: "Testo (Vitest/Playwright), meço com Lighthouse, publico (Vercel, Hostinger ou VPS) e acompanho os ajustes pós-lançamento.",
          en: "I test (Vitest/Playwright), measure with Lighthouse, ship (Vercel, Hostinger or VPS) and follow up on post-launch tweaks.",
        },
      },
    ],
    includes: [
      { pt: "Design fiel ao layout (Figma) ou criado do zero", en: "Pixel-faithful to the layout (Figma) or designed from scratch" },
      { pt: "Componentes tipados e reutilizáveis (design system)", en: "Typed, reusable components (design system)" },
      { pt: "100% responsivo (celular, tablet e desktop)", en: "Fully responsive (mobile, tablet and desktop)" },
      { pt: "Acessibilidade: semântica, teclado e contraste", en: "Accessibility: semantics, keyboard and contrast" },
      { pt: "SEO técnico, sitemap e dados estruturados (JSON-LD)", en: "Technical SEO, sitemap and structured data (JSON-LD)" },
      { pt: "Performance otimizada (imagens, fontes, bundle)", en: "Optimized performance (images, fonts, bundle)" },
      { pt: "Multi-idioma (i18n) e tema claro/escuro", en: "Multi-language (i18n) and light/dark theme" },
      { pt: "Animações sutis (Framer Motion / GSAP)", en: "Subtle motion (Framer Motion / GSAP)" },
      { pt: "Formulário de contato com envio de e-mail", en: "Contact form with email delivery" },
      { pt: "Deploy, domínio e analytics configurados", en: "Deploy, domain and analytics set up" },
    ],
    stack: [
      { label: { pt: "Base", en: "Core" }, items: ["React", "Next.js", "TypeScript"] },
      { label: { pt: "Estilo & motion", en: "Styling & motion" }, items: ["Tailwind CSS", "shadcn/ui", "Framer Motion", "GSAP"] },
      { label: { pt: "Qualidade", en: "Quality" }, items: ["Vitest", "Playwright", "Lighthouse", "axe"] },
      { label: { pt: "Deploy", en: "Deploy" }, items: ["Vercel", "Hostinger", "GitHub Actions"] },
    ],
    projects: ["turn-io", "agilify", "eduardo-souza-portfolio", "formula-idiomas"],
    faq: [
      {
        q: { pt: "Você trabalha a partir de um design pronto?", en: "Do you work from an existing design?" },
        a: {
          pt: "Sim — implemento layouts do Figma com fidelidade. Se ainda não houver design, proponho um no estilo do projeto antes de codar.",
          en: "Yes — I implement Figma layouts faithfully. If there's no design yet, I propose one in the project's style before coding.",
        },
      },
      {
        q: { pt: "Consigo editar o conteúdo depois?", en: "Can I edit the content afterwards?" },
        a: {
          pt: "Sim. Posso ligar o site a um painel administrativo próprio (como neste portfólio) ou a um banco/CMS, para editar textos e imagens sem mexer no código.",
          en: "Yes. I can connect the site to a custom admin panel (like this portfolio) or a database/CMS, so texts and images can be edited without touching code.",
        },
      },
      {
        q: { pt: "Você pega projetos já existentes?", en: "Do you take over existing projects?" },
        a: {
          pt: "Pego. Começo por uma leitura do código e um diagnóstico (performance, acessibilidade, dívidas técnicas) e evoluo em etapas, sem reescrever tudo à toa.",
          en: "I do. I start by reading the code and diagnosing it (performance, accessibility, tech debt), then improve it step by step without needless rewrites.",
        },
      },
    ],
    tags: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    metaTitle: {
      pt: "Front-end & Interfaces — React e Next.js",
      en: "Front-end & Interfaces — React and Next.js",
    },
    metaDescription: {
      pt: "Desenvolvimento front-end com React, Next.js e TypeScript: componentes reutilizáveis, performance (Core Web Vitals), acessibilidade e SEO técnico.",
      en: "Front-end development with React, Next.js and TypeScript: reusable components, performance (Core Web Vitals), accessibility and technical SEO.",
    },
  },
  {
    slug: "sistemas",
    n: "02",
    image: "/services/sistemas.webp",
    accent: "#34D399",
    title: { pt: "Sistemas & APIs", en: "Systems & APIs" },
    tagline: {
      pt: "Back-end, painéis e APIs REST — da modelagem do banco ao deploy.",
      en: "Back-end, dashboards and REST APIs — from database modeling to deploy.",
    },
    intro: {
      pt: "Construo aplicações completas: autenticação, CRUD, dashboards, relatórios e APIs REST sobre banco relacional. Modelo os dados, escrevo a lógica de negócio e exponho endpoints seguros e bem documentados — de sistemas de gestão e agendamento a PDV que funciona offline, além de automações em Python.",
      en: "I build complete applications: authentication, CRUD, dashboards, reports and REST APIs on relational databases. I model the data, write the business logic and expose secure, well-documented endpoints — from management and scheduling systems to an offline-capable POS, plus Python automations.",
    },
    forWho: {
      pt: "Onde eu mais agrego: produtos que precisam de um back-end confiável e um painel de administração sob medida, integrados ao front-end.",
      en: "Where I add the most value: products that need a reliable back-end and a tailor-made admin panel, integrated with the front-end.",
    },
    highlights: [
      { value: { pt: "Full-stack", en: "Full-stack" }, label: { pt: "banco, API e interface no mesmo fluxo", en: "database, API and UI in one flow" } },
      { value: { pt: "Offline-first", en: "Offline-first" }, label: { pt: "PWA com service worker e sincronização", en: "PWA with service worker and sync" } },
      { value: { pt: "Auth + RBAC", en: "Auth + RBAC" }, label: { pt: "login, sessões e permissões por perfil", en: "login, sessions and role-based permissions" } },
    ],
    process: [
      {
        title: { pt: "Mapeamento", en: "Mapping" },
        desc: {
          pt: "Entendo o fluxo de trabalho atual, quem usa o sistema e o que pode ser automatizado ou centralizado.",
          en: "I map the current workflow, who uses the system and what can be automated or centralized.",
        },
      },
      {
        title: { pt: "Modelagem", en: "Modeling" },
        desc: {
          pt: "Modelo o banco (Prisma/SQL), as regras de negócio, os perfis de acesso e o contrato da API — validado com Zod.",
          en: "I model the database (Prisma/SQL), business rules, access roles and the API contract — validated with Zod.",
        },
      },
      {
        title: { pt: "Construção", en: "Build" },
        desc: {
          pt: "Desenvolvo API e painel: autenticação, CRUD, relatórios, uploads, notificações e as integrações que a operação precisa.",
          en: "I build the API and the dashboard: authentication, CRUD, reports, uploads, notifications and the integrations the operation needs.",
        },
      },
      {
        title: { pt: "Entrega & operação", en: "Ship & operate" },
        desc: {
          pt: "Testes, CI (GitHub Actions), deploy com backup e monitoramento, e acompanhamento para tudo rodar liso no dia a dia.",
          en: "Tests, CI (GitHub Actions), deploy with backups and monitoring, and follow-up so it runs smoothly day to day.",
        },
      },
    ],
    includes: [
      { pt: "Modelagem de banco relacional (PostgreSQL/MySQL)", en: "Relational database modeling (PostgreSQL/MySQL)" },
      { pt: "API REST com validação de dados (Zod)", en: "REST API with data validation (Zod)" },
      { pt: "Login, sessões e permissões por perfil", en: "Login, sessions and role-based permissions" },
      { pt: "Painel administrativo com CRUD completo", en: "Admin dashboard with full CRUD" },
      { pt: "Relatórios, tabelas e gráficos", en: "Reports, tables and charts" },
      { pt: "Agenda, notificações e e-mails transacionais", en: "Scheduling, notifications and transactional emails" },
      { pt: "Upload de arquivos e imagens", en: "File and image uploads" },
      { pt: "PWA com funcionamento offline", en: "PWA that works offline" },
      { pt: "Automações e scripts (Python)", en: "Automations and scripts (Python)" },
      { pt: "Testes, CI e deploy (VPS, PM2, Supabase)", en: "Tests, CI and deploy (VPS, PM2, Supabase)" },
    ],
    stack: [
      { label: { pt: "Aplicação", en: "Application" }, items: ["Next.js", "TypeScript", "Node.js", "PHP"] },
      { label: { pt: "Dados", en: "Data" }, items: ["PostgreSQL", "MySQL", "Prisma", "Supabase"] },
      { label: { pt: "Auth & validação", en: "Auth & validation" }, items: ["NextAuth", "Auth.js", "Zod"] },
      { label: { pt: "Automação & infra", en: "Automation & infra" }, items: ["Python", "GitHub Actions", "PM2"] },
    ],
    projects: ["sistema-up", "thai-cross", "estetica-ana-clara", "prefeitura-inconfidentes", "sistema-atendimento", "zapscribe"],
    faq: [
      {
        q: { pt: "Dá para começar pequeno?", en: "Can we start small?" },
        a: {
          pt: "Dá — e é o recomendado. Começamos por um MVP com o fluxo principal funcionando e evoluímos por módulos conforme o uso real.",
          en: "Yes — and it's recommended. We start with an MVP covering the main flow and grow it module by module based on real usage.",
        },
      },
      {
        q: { pt: "O sistema funciona sem internet?", en: "Can the system work offline?" },
        a: {
          pt: "Quando faz sentido, sim. No Sistema UP, por exemplo, o PDV continua vendendo offline e sincroniza quando a conexão volta.",
          en: "When it makes sense, yes. In Sistema UP, for example, the POS keeps selling offline and syncs once the connection is back.",
        },
      },
      {
        q: { pt: "E a segurança dos dados?", en: "What about data security?" },
        a: {
          pt: "Senhas com hash, sessões seguras, validação de toda entrada, permissões por perfil e credenciais fora do código. Backups entram no plano de deploy.",
          en: "Hashed passwords, secure sessions, validation on every input, role-based permissions and credentials kept out of the code. Backups are part of the deploy plan.",
        },
      },
    ],
    tags: ["Node.js", "PHP", "MySQL", "PostgreSQL", "Prisma", "REST APIs"],
    metaTitle: {
      pt: "Sistemas & APIs — back-end e painéis",
      en: "Systems & APIs — back-end and dashboards",
    },
    metaDescription: {
      pt: "Desenvolvimento de sistemas, painéis administrativos e APIs REST com autenticação, CRUD e banco de dados relacional.",
      en: "Development of systems, admin dashboards and REST APIs with authentication, CRUD and relational databases.",
    },
  },
  {
    slug: "lojas",
    n: "03",
    image: "/services/lojas.webp",
    accent: "#F59E0B",
    title: { pt: "E-commerce & Integrações", en: "E-commerce & Integrations" },
    tagline: {
      pt: "Checkout, pagamentos e integrações — performance e segurança em primeiro lugar.",
      en: "Checkout, payments and integrations — performance and security first.",
    },
    intro: {
      pt: "Construo fluxos de e-commerce com catálogo, carrinho, checkout e integração de pagamentos (gateways e webhooks), cálculo de frete e controle de estoque. Foco em performance, segurança e uma experiência de compra que converte — com painel para acompanhar pedidos de ponta a ponta.",
      en: "I build e-commerce flows with catalog, cart, checkout and payment integration (gateways and webhooks), shipping quotes and stock control. Focused on performance, security and a purchase experience that converts — with a dashboard to follow orders end to end.",
    },
    forWho: {
      pt: "Onde eu mais agrego: projetos que precisam conectar front-end, pagamentos e serviços externos num fluxo de compra confiável e rápido.",
      en: "Where I add the most value: projects that need to connect front-end, payments and external services in a reliable, fast purchase flow.",
    },
    highlights: [
      { value: { pt: "Pix & cartão", en: "Pix & card" }, label: { pt: "Mercado Pago com confirmação via webhook", en: "Mercado Pago with webhook confirmation" } },
      { value: { pt: "Frete real", en: "Live shipping" }, label: { pt: "cotação com Melhor Envio e Correios", en: "quotes via Melhor Envio and Correios" } },
      { value: { pt: "SEO de produto", en: "Product SEO" }, label: { pt: "páginas indexáveis com dados estruturados", en: "indexable pages with structured data" } },
    ],
    process: [
      {
        title: { pt: "Catálogo", en: "Catalog" },
        desc: {
          pt: "Organizamos produtos, categorias, variações e preços de forma clara e fácil de gerenciar.",
          en: "We organize products, categories, variations and prices in a clear, easy-to-manage way.",
        },
      },
      {
        title: { pt: "Vitrine", en: "Storefront" },
        desc: {
          pt: "Crio uma vitrine rápida e fácil de navegar, com busca, filtros e páginas de produto otimizadas para SEO.",
          en: "I build a fast, easy-to-browse storefront with search, filters and SEO-optimized product pages.",
        },
      },
      {
        title: { pt: "Checkout & integrações", en: "Checkout & integrations" },
        desc: {
          pt: "Integro pagamento (Pix/cartão), frete e estoque, com webhooks confirmando cada pedido de forma segura.",
          en: "I integrate payments (Pix/card), shipping and stock, with webhooks confirming each order securely.",
        },
      },
      {
        title: { pt: "Lançamento", en: "Launch" },
        desc: {
          pt: "Testo o fluxo de compra de ponta a ponta (Playwright), publico e otimizo cada etapa para reduzir abandono de carrinho.",
          en: "I test the purchase flow end to end (Playwright), ship it and optimize each step to reduce cart abandonment.",
        },
      },
    ],
    includes: [
      { pt: "Catálogo com categorias, variações e busca", en: "Catalog with categories, variations and search" },
      { pt: "Carrinho e checkout otimizados para conversão", en: "Conversion-optimized cart and checkout" },
      { pt: "Pagamentos via Pix e cartão (Mercado Pago)", en: "Pix and card payments (Mercado Pago)" },
      { pt: "Webhooks para confirmar pedidos com segurança", en: "Webhooks to confirm orders securely" },
      { pt: "Cálculo de frete (Melhor Envio / Correios)", en: "Shipping quotes (Melhor Envio / Correios)" },
      { pt: "Controle de estoque e status de pedidos", en: "Stock control and order status" },
      { pt: "Painel de pedidos, clientes e vendas", en: "Orders, customers and sales dashboard" },
      { pt: "E-mails transacionais da compra", en: "Transactional purchase emails" },
      { pt: "SEO de produto e dados estruturados", en: "Product SEO and structured data" },
      { pt: "Testes do fluxo de compra (Playwright)", en: "Purchase-flow tests (Playwright)" },
    ],
    stack: [
      { label: { pt: "Loja", en: "Store" }, items: ["Next.js", "TypeScript", "Zustand", "Tailwind CSS"] },
      { label: { pt: "Back-end", en: "Back-end" }, items: ["Supabase", "PHP", "Zod"] },
      { label: { pt: "Integrações", en: "Integrations" }, items: ["Mercado Pago", "Melhor Envio", "Correios API"] },
      { label: { pt: "Qualidade", en: "Quality" }, items: ["Playwright", "SEO"] },
    ],
    projects: ["silver-ocean", "espaco-chic", "berilo-cafe"],
    faq: [
      {
        q: { pt: "Por que não usar uma plataforma pronta?", en: "Why not use an off-the-shelf platform?" },
        a: {
          pt: "Plataformas prontas resolvem bem o básico. Uma loja sob medida faz sentido quando você precisa de experiência própria, regras específicas ou quer fugir de mensalidades e taxas por venda.",
          en: "Off-the-shelf platforms handle the basics well. A custom store makes sense when you need your own experience, specific rules, or want to avoid monthly fees and per-sale charges.",
        },
      },
      {
        q: { pt: "Quais formas de pagamento?", en: "Which payment methods?" },
        a: {
          pt: "Pix e cartão via Mercado Pago, com confirmação automática por webhook. Outros gateways podem ser integrados conforme a necessidade.",
          en: "Pix and cards via Mercado Pago, with automatic webhook confirmation. Other gateways can be integrated as needed.",
        },
      },
      {
        q: { pt: "Eu consigo gerenciar a loja sozinho?", en: "Can I manage the store myself?" },
        a: {
          pt: "Sim. Você cadastra produtos, acompanha pedidos e atualiza estoque por um painel — sem depender de mim no dia a dia.",
          en: "Yes. You add products, track orders and update stock from a dashboard — without depending on me day to day.",
        },
      },
    ],
    tags: ["E-commerce", "Pagamentos", "Webhooks", "Integrações", "Mercado Pago"],
    metaTitle: {
      pt: "E-commerce & Integrações — checkout e pagamentos",
      en: "E-commerce & Integrations — checkout and payments",
    },
    metaDescription: {
      pt: "Desenvolvimento de e-commerce e integrações: catálogo, checkout, pagamentos (gateways e webhooks) e controle de estoque, com foco em performance e conversão.",
      en: "E-commerce and integrations development: catalog, checkout, payments (gateways and webhooks) and stock control, focused on performance and conversion.",
    },
  },
];

/** Copy da página índice de serviços (/services). Bilíngue pt/en (fallback via pickText). */
export const servicesIndexCopy = {
  eyebrow: { pt: "Serviços", en: "Services" } as LocalizedText,
  heading: {
    pt: "Soluções sob medida para o seu negócio crescer",
    en: "Tailored solutions to grow your business",
  } as LocalizedText,
  text: {
    pt: "Do front-end que encanta ao sistema que organiza a operação e à loja que fatura — cada projeto é construído do zero, com foco em performance, acessibilidade e código que dura.",
    en: "From the front-end that delights to the system that runs your operation and the store that earns — every project is built from scratch, focused on performance, accessibility and code that lasts.",
  } as LocalizedText,
  metaTitle: {
    pt: "Serviços — Front-end, Sistemas e E-commerce | Luiz Souza",
    en: "Services — Front-end, Systems and E-commerce | Luiz Souza",
  } as LocalizedText,
  metaDescription: {
    pt: "Front-end com React e Next.js, sistemas e APIs com banco relacional e e-commerce com pagamentos e frete integrados. Performance, acessibilidade e código limpo.",
    en: "Front-end with React and Next.js, systems and APIs on relational databases, and e-commerce with integrated payments and shipping. Performance, accessibility and clean code.",
  } as LocalizedText,
  forWhoLabel: { pt: "Ideal para", en: "Ideal for" } as LocalizedText,
  includesLabel: { pt: "O que entrego", en: "What I deliver" } as LocalizedText,
  cta: { pt: "Ver detalhes", en: "See details" } as LocalizedText,
};

/** Rótulos das seções extras do detalhe de serviço (pt/en, fallback via pickText). */
export const serviceDetailCopy = {
  stack: { pt: "Stack que uso", en: "Stack I use" } as LocalizedText,
  projects: { pt: "Onde já fiz isso", en: "Where I've done this" } as LocalizedText,
  projectCta: { pt: "Ver case", en: "View case" } as LocalizedText,
  faq: { pt: "Perguntas frequentes", en: "FAQ" } as LocalizedText,
};

export const serviceSlugs = services.map((s) => s.slug);

export function getService(slug: string): ServiceDetailData | undefined {
  return services.find((s) => s.slug === slug);
}

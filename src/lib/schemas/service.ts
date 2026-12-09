import { z } from "zod";
import { bilingual } from "./shared";
import type { LocalizedText } from "@/lib/i18n";

/** Passo do processo, já bilíngue no JSON da coluna `process`. */
const apiServiceStepSchema = z.object({ title: bilingual, desc: bilingual });

/** Blocos editoriais (coluna `extras`). Opcionais: banco sem a migração não os envia. */
const apiHighlightSchema = z.object({ value: bilingual, label: bilingual });
const apiStackGroupSchema = z.object({ label: bilingual, items: z.array(z.string()) });
const apiFaqSchema = z.object({ q: bilingual, a: bilingual });

/** Linha crua de services.php → service_row_to_api. */
export const apiServiceSchema = z.object({
  id: z.number().int(),
  slug: z.string().min(1),
  n: z.string().nullable(),
  image: z.string().nullable(),
  accent: z.string().nullable(),
  title_pt: z.string().nullable(),
  title_en: z.string().nullable(),
  tagline_pt: z.string().nullable(),
  tagline_en: z.string().nullable(),
  intro_pt: z.string().nullable(),
  intro_en: z.string().nullable(),
  forwho_pt: z.string().nullable(),
  forwho_en: z.string().nullable(),
  process: z.array(apiServiceStepSchema),
  includes: z.array(bilingual),
  tags: z.array(z.string()),
  highlights: z.array(apiHighlightSchema).optional().default([]),
  stack: z.array(apiStackGroupSchema).optional().default([]),
  projects: z.array(z.string()).optional().default([]),
  faq: z.array(apiFaqSchema).optional().default([]),
  meta_title_pt: z.string().nullable(),
  meta_title_en: z.string().nullable(),
  meta_description_pt: z.string().nullable(),
  meta_description_en: z.string().nullable(),
  ordem: z.number().int(),
  publicado: z.boolean(),
});
export type ApiService = z.infer<typeof apiServiceSchema>;

export const servicesListResponseSchema = z.object({ services: z.array(apiServiceSchema) });
export const serviceResponseSchema = z.object({ service: apiServiceSchema });

export interface ServiceStep {
  title: LocalizedText;
  desc: LocalizedText;
}

/** Modelo de domínio consumido pela UI (espelha ServiceDetailData + metadados). */
export interface Service {
  id: number;
  slug: string;
  n?: string;
  image?: string;
  accent?: string;
  title: LocalizedText;
  tagline: LocalizedText;
  intro: LocalizedText;
  forWho: LocalizedText;
  process: ServiceStep[];
  includes: LocalizedText[];
  tags: string[];
  highlights: { value: LocalizedText; label: LocalizedText }[];
  stack: { label: LocalizedText; items: string[] }[];
  /** IDs de projetos (src/data/projects) que comprovam o serviço. */
  projects: string[];
  faq: { q: LocalizedText; a: LocalizedText }[];
  metaTitle: LocalizedText;
  metaDescription: LocalizedText;
  ordem: number;
  publicado: boolean;
}

/** Campo bilíngue de serviço: sempre LocalizedText (vazio se ambos nulos). */
function loc(pt: string | null, en: string | null): LocalizedText {
  return { pt: pt ?? "", en: en ?? "" };
}

/** Aceita a linha já validada ou crua (sem `extras`, de banco sem a migração). */
export function apiServiceToService(
  row: Omit<ApiService, "highlights" | "stack" | "projects" | "faq"> & Partial<ApiService>,
): Service {
  return {
    id: row.id,
    slug: row.slug,
    n: row.n ?? undefined,
    image: row.image ?? undefined,
    accent: row.accent ?? undefined,
    title: loc(row.title_pt, row.title_en),
    tagline: loc(row.tagline_pt, row.tagline_en),
    intro: loc(row.intro_pt, row.intro_en),
    forWho: loc(row.forwho_pt, row.forwho_en),
    process: row.process,
    includes: row.includes,
    tags: row.tags,
    highlights: row.highlights ?? [],
    stack: row.stack ?? [],
    projects: row.projects ?? [],
    faq: row.faq ?? [],
    metaTitle: loc(row.meta_title_pt, row.meta_title_en),
    metaDescription: loc(row.meta_description_pt, row.meta_description_en),
    ordem: row.ordem,
    publicado: row.publicado,
  };
}

/** Payload de criação/edição enviado pelo painel. */
export const serviceInputSchema = z.object({
  n: z.string().optional(),
  image: z.string().optional(),
  accent: z.string().optional(),
  title: bilingual,
  tagline: bilingual.optional(),
  intro: bilingual.optional(),
  forWho: bilingual.optional(),
  process: z.array(z.object({ title: bilingual, desc: bilingual })),
  includes: z.array(bilingual),
  tags: z.array(z.string().min(1)),
  highlights: z.array(z.object({ value: bilingual, label: bilingual })).optional(),
  stack: z.array(z.object({ label: bilingual, items: z.array(z.string()) })).optional(),
  projects: z.array(z.string()).optional(),
  faq: z.array(z.object({ q: bilingual, a: bilingual })).optional(),
  metaTitle: bilingual.optional(),
  metaDescription: bilingual.optional(),
  publicado: z.boolean(),
});
export type ServiceInput = z.infer<typeof serviceInputSchema>;

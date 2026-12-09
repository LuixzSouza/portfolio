import { z } from "zod";
import { bilingual, localizedTextSchema, optionalUrl, pickLocalized } from "./shared";
import type { LocalizedList, LocalizedText } from "@/lib/i18n";

export { localizedTextSchema };

/**
 * Linha crua que a API PHP retorna (colunas do MySQL). O PHP é responsável por
 * fazer o cast dos tipos: `tecnologias` via json_decode, `publicado` em boolean,
 * inteiros em number. Este schema valida a resposta antes de usá-la no front.
 */
/** Lista bilíngue {pt:[], en:[]} (parágrafos/itens do case). */
const bilingualList = z.object({ pt: z.array(z.string()), en: z.array(z.string()) });

/** Conteúdo do case (coluna `extras`). Opcional: banco sem a migração não envia. */
const apiProjectExtrasSchema = z
  .object({
    resumo: bilingual.partial().optional(),
    conteudo: bilingualList.optional(),
    objetivos: bilingualList.optional(),
    desafios: bilingualList.optional(),
    aprendizados: bilingualList.optional(),
  })
  .optional()
  .default({});

export const apiProjectSchema = z.object({
  id: z.number().int(),
  slug: z.string().min(1),
  nome: z.string().min(1),
  imagem: z.string().nullable(),
  tecnologias: z.array(z.string()),
  link_linkedin: z.string().nullable(),
  link_github: z.string().nullable(),
  link_ver_projeto: z.string().nullable(),
  descricao_pt: z.string().nullable(),
  descricao_en: z.string().nullable(),
  data_pt: z.string().nullable(),
  data_en: z.string().nullable(),
  extras: apiProjectExtrasSchema,
  ordem: z.number().int(),
  publicado: z.boolean(),
});
export type ApiProject = z.infer<typeof apiProjectSchema>;

export const apiProjectsListSchema = z.array(apiProjectSchema);

/** Envelopes de resposta da API PHP. */
export const projectsListResponseSchema = z.object({ projects: apiProjectsListSchema });
export const projectResponseSchema = z.object({ project: apiProjectSchema });

export interface ProjectLinks {
  linkedin?: string;
  github?: string;
  verProjeto?: string;
}

/** Modelo de domínio consumido pelos componentes do front. */
export interface Project {
  id: number;
  slug: string;
  nome: string;
  imagem?: string;
  tecnologias: string[];
  links: ProjectLinks;
  descricao?: LocalizedText;
  data?: LocalizedText;
  /** Conteúdo do case vindo do banco — ausente quando vazio (o estático prevalece). */
  resumo?: LocalizedText;
  conteudo?: LocalizedList;
  objetivos?: LocalizedList;
  desafios?: LocalizedList;
  aprendizados?: LocalizedList;
  ordem: number;
  publicado: boolean;
}

/** Lista bilíngue → LocalizedList, ou undefined se ambos os idiomas vazios. */
function listOrUndefined(v?: { pt: string[]; en: string[] }): LocalizedList | undefined {
  if (!v || (v.pt.length === 0 && v.en.length === 0)) return undefined;
  return { pt: v.pt, en: v.en };
}

/** Bloco editável do case no painel (resumo + listas, um item por linha). */
export interface ProjectCaseInput {
  resumo?: { pt: string; en: string };
  conteudo?: { pt: string[]; en: string[] };
  objetivos?: { pt: string[]; en: string[] };
  desafios?: { pt: string[]; en: string[] };
  aprendizados?: { pt: string[]; en: string[] };
}

/** Converte a linha da API no modelo de domínio usado pela UI. */
/** Aceita a linha validada ou crua sem `extras` (banco sem a migração). */
export function apiProjectToProject(
  row: Omit<ApiProject, "extras"> & { extras?: ApiProject["extras"] },
): Project {
  const ex = row.extras ?? {};
  return {
    id: row.id,
    slug: row.slug,
    nome: row.nome,
    imagem: row.imagem ?? undefined,
    tecnologias: row.tecnologias,
    links: {
      linkedin: row.link_linkedin ?? undefined,
      github: row.link_github ?? undefined,
      verProjeto: row.link_ver_projeto ?? undefined,
    },
    descricao: pickLocalized(row.descricao_pt, row.descricao_en),
    data: pickLocalized(row.data_pt, row.data_en),
    resumo: pickLocalized(ex.resumo?.pt || null, ex.resumo?.en || null),
    conteudo: listOrUndefined(ex.conteudo),
    objetivos: listOrUndefined(ex.objetivos),
    desafios: listOrUndefined(ex.desafios),
    aprendizados: listOrUndefined(ex.aprendizados),
    ordem: row.ordem,
    publicado: row.publicado,
  };
}

/** Payload de criação/edição enviado pelo painel ao backend. */
export const projectInputSchema = z.object({
  nome: z.string().min(1, "Informe o nome do projeto."),
  imagem: z.string().optional(),
  tecnologias: z.array(z.string().min(1)),
  links: z.object({
    linkedin: optionalUrl,
    github: optionalUrl,
    verProjeto: optionalUrl,
  }),
  descricao: bilingual.optional(),
  data: bilingual.optional(),
  resumo: bilingual.optional(),
  conteudo: bilingualList.optional(),
  objetivos: bilingualList.optional(),
  desafios: bilingualList.optional(),
  aprendizados: bilingualList.optional(),
  publicado: z.boolean(),
});
export type ProjectInput = z.infer<typeof projectInputSchema>;

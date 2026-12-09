import { slugify } from "@/lib/slug";

/** API (editável no painel) + projetos locais que ainda não existem no banco. */
export function withLocalProjects<T extends { nome: string }>(api: T[], local: T[]): T[] {
  const known = new Set(api.map((p) => slugify(p.nome)));
  const missing = local.filter((p) => !known.has(slugify(p.nome)));
  return [...missing, ...api];
}

type Base = { id: string | number; nome: string; links?: Record<string, string | undefined> };

/** Remove chaves `undefined` (senão o spread apagaria o valor local). */
function defined<T extends object>(o: T): Partial<T> {
  return Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;
}

/**
 * Projeto da API sobre o projeto local equivalente (mesmo slug/nome). A API só
 * tem os campos básicos (nome, imagem, techs, links, descrição, data); o conteúdo
 * rico do estático (resumo, conteúdo, objetivos, desafios, aprendizados, galeria,
 * destaque…) é preservado, assim como o `id` textual usado pelos cases
 * (/work/case/<id>) — o da API é numérico.
 */
export function enrichFromLocal<L extends Base>(api: Partial<L> & { nome: string; slug?: string }, local: L[]): L {
  const match = local.find((lp) => slugify(lp.nome) === api.slug || lp.nome === api.nome);
  if (!match) return api as unknown as L;
  const fromApi = defined(api);
  return {
    ...match,
    ...fromApi,
    id: match.id,
    links: { ...match.links, ...defined(api.links ?? {}) },
  } as L;
}

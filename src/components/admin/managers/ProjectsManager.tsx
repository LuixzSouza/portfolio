"use client";

import { listAllProjects, createProject, updateProject, deleteProject, reorderProjects } from "@/lib/api";
import type { Project, ProjectInput } from "@/lib/schemas/project";
import { EntityManager } from "../EntityManager";
import { Bilingual, Checkbox, Field, ImageField, TagsInput, TextInput } from "../fields";
import { pair } from "../utils";
import type { PreviewData } from "../PreviewCard";
import { projetos } from "@/data/projects";
import { slugify } from "@/lib/slug";
import type { LocalizedList, LocalizedText } from "@/lib/i18n";

type CaseListKey = "conteudo" | "objetivos" | "desafios" | "aprendizados";
const CASE_LISTS: { key: CaseListKey; label: string; help: string }[] = [
  { key: "conteudo", label: "A solução (parágrafos)", help: "Um parágrafo por linha." },
  { key: "objetivos", label: "Objetivos", help: "Um item por linha." },
  { key: "desafios", label: "Desafios", help: "Um item por linha. Com desafios preenchidos o projeto vira um case." },
  { key: "aprendizados", label: "Aprendizados", help: "Um item por linha." },
];

/** LocalizedList → {pt:[], en:[]} (só pt/en são editáveis no painel). */
function listPair(v?: LocalizedList): { pt: string[]; en: string[] } {
  if (!v) return { pt: [], en: [] };
  if (Array.isArray(v)) return { pt: v, en: [] };
  return { pt: v.pt ?? [], en: v.en ?? [] };
}

/**
 * Conteúdo do case: o do banco quando existe; senão o do estático (@/data) —
 * assim o editor já abre com o texto atual em vez de campos vazios.
 */
function caseFields(p: Project) {
  const local = projetos.find((lp) => slugify(lp.nome) === p.slug || lp.nome === p.nome);
  const text = (api?: LocalizedText, fallback?: LocalizedText) => pair(api ?? fallback);
  return {
    resumo: text(p.resumo, local?.resumo),
    conteudo: listPair(p.conteudo ?? local?.conteudo),
    objetivos: listPair(p.objetivos ?? local?.objetivos),
    desafios: listPair(p.desafios ?? local?.desafios),
    aprendizados: listPair(p.aprendizados ?? local?.aprendizados),
  };
}

// --- Projetos ---
export function ProjectsManager() {
  return (
    <EntityManager<Project, ProjectInput>
      title="Projetos"
      fetchAll={listAllProjects}
      create={createProject}
      update={updateProject}
      remove={deleteProject}
      reorder={reorderProjects}
      getId={(p) => p.id}
      rowTitle={(p) => p.nome}
      rowSubtitle={(p) => p.tecnologias.join(", ")}
      isPublished={(p) => p.publicado}
      previewType="project"
      emptyInput={{
        nome: "", imagem: "", tecnologias: [],
        links: { linkedin: "", github: "", verProjeto: "" },
        descricao: { pt: "", en: "" }, data: { pt: "", en: "" },
        resumo: { pt: "", en: "" },
        conteudo: { pt: [], en: [] }, objetivos: { pt: [], en: [] },
        desafios: { pt: [], en: [] }, aprendizados: { pt: [], en: [] },
        publicado: true,
      }}
      toInput={(p) => ({
        nome: p.nome,
        imagem: p.imagem ?? "",
        tecnologias: p.tecnologias,
        links: {
          linkedin: p.links.linkedin ?? "",
          github: p.links.github ?? "",
          verProjeto: p.links.verProjeto ?? "",
        },
        descricao: pair(p.descricao),
        data: pair(p.data),
        ...caseFields(p),
        publicado: p.publicado,
      })}
      toPreview={(p): PreviewData => ({
        title: p.nome,
        subtitle: p.tecnologias.join(", "),
        description: typeof p.descricao === "string" ? p.descricao : p.descricao?.pt || p.descricao?.en || "",
        image: p.imagem,
        published: p.publicado,
        url: p.links.verProjeto,
        tags: p.tecnologias,
        date: typeof p.data === "string" ? p.data : p.data?.pt || p.data?.en || "",
      })}
      renderForm={(input, set) => (
        <>
          <Field label="Nome do projeto">
            <TextInput
              value={input.nome}
              onChange={(nome) => set({ nome })}
              placeholder="Ex: Casa Pronta, Portfolio Pessoal..."
            />
          </Field>

          <ImageField
            label="Imagem do projeto"
            value={input.imagem ?? ""}
            onChange={(imagem) => set({ imagem })}
            helpText="Imagem principal que representa o projeto (recomendado: 1200x800px)"
          />

          <TagsInput
            label="Tecnologias utilizadas"
            value={input.tecnologias}
            onChange={(tecnologias) => set({ tecnologias })}
            placeholder="React, TypeScript, Node.js..."
          />

          <Bilingual
            label="Descrição"
            value={input.descricao ?? { pt: "", en: "" }}
            onChange={(descricao) => set({ descricao })}
            multiline
            placeholder={{
              pt: "Descreva o projeto, seus objetivos e características...",
              en: "Describe the project, its goals and features..."
            }}
          />

          <Bilingual
            label="Data/Período"
            value={input.data ?? { pt: "", en: "" }}
            onChange={(data) => set({ data })}
            placeholder={{
              pt: "Ex: Janeiro 2024, 2023-2024, Em desenvolvimento...",
              en: "Ex: January 2024, 2023-2024, In development..."
            }}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="LinkedIn (post sobre o projeto)">
              <TextInput
                value={input.links.linkedin ?? ""}
                onChange={(v) => set({ links: { ...input.links, linkedin: v } })}
                placeholder="https://linkedin.com/posts/..."
              />
            </Field>

            <Field label="GitHub (repositório)">
              <TextInput
                value={input.links.github ?? ""}
                onChange={(v) => set({ links: { ...input.links, github: v } })}
                placeholder="https://github.com/usuario/projeto"
              />
            </Field>
          </div>

          <Field label="URL do projeto (para visualização)">
            <TextInput
              value={input.links.verProjeto ?? ""}
              onChange={(v) => set({ links: { ...input.links, verProjeto: v } })}
              placeholder="https://meusite.com.br"
            />
          </Field>

          {/* Estudo de caso */}
          <div className="space-y-4 rounded-2xl border border-foreground/10 p-4">
            <h4 className="text-sm font-semibold uppercase tracking-widest text-muted">
              Estudo de caso (opcional)
            </h4>
            <Bilingual
              label="Resumo (frase de abertura do case)"
              value={input.resumo ?? { pt: "", en: "" }}
              onChange={(resumo) => set({ resumo })}
              multiline
            />
            {CASE_LISTS.map(({ key, label, help }) => {
              const v = input[key] ?? { pt: [], en: [] };
              return (
                <Bilingual
                  key={key}
                  label={label}
                  helpText={help}
                  multiline
                  // Linhas cruas (inclusive vazias) p/ o Enter funcionar; o PHP descarta as vazias.
                  value={{ pt: v.pt.join("\n"), en: v.en.join("\n") }}
                  onChange={(t) => set({ [key]: { pt: t.pt.split("\n"), en: t.en.split("\n") } })}
                />
              );
            })}
          </div>

          <Checkbox
            label="Projeto publicado"
            checked={input.publicado}
            onChange={(publicado) => set({ publicado })}
            helpText="Projetos publicados aparecerão no portfólio público"
          />
        </>
      )}
    />
  );
}

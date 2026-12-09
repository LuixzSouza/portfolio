"use client";

import { listAllServices, createService, updateService, deleteService, reorderServices } from "@/lib/api";
import type { Service, ServiceInput } from "@/lib/schemas/service";
import { EntityManager } from "../EntityManager";
import { Bilingual, Checkbox, Field, ImageField, TagsInput, TextInput } from "../fields";
import { pair } from "../utils";
import type { PreviewData } from "../PreviewCard";
import { Plus, Trash2 } from "lucide-react";
import { projetos } from "@/data/projects";

const EMPTY = { pt: "", en: "" };
const ADD_BTN =
  "flex items-center gap-2 rounded-xl border border-foreground/15 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-foreground/5";
const DEL_BTN = "rounded-lg p-1.5 text-muted transition-colors hover:bg-red-500/10 hover:text-red-500";

/** Bloco com título + botão "adicionar" (padrão dos editores de lista do serviço). */
function ListBlock({ title, addLabel, onAdd, children }: {
  title: string;
  addLabel: string;
  onAdd: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4 rounded-2xl border border-foreground/10 p-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold uppercase tracking-widest text-muted">{title}</h4>
        <button type="button" onClick={onAdd} className={ADD_BTN}>
          <Plus className="h-3 w-3" /> {addLabel}
        </button>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

/** Cartão de um item da lista com cabeçalho e botão remover. */
function ItemCard({ label, onRemove, children }: { label: string; onRemove: () => void; children: React.ReactNode }) {
  return (
    <div className="space-y-3 rounded-xl border border-foreground/10 bg-surface p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted">{label}</span>
        <button type="button" onClick={onRemove} className={DEL_BTN} aria-label={`Remover ${label}`}>
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
      {children}
    </div>
  );
}

// --- Serviços ---
export function ServicesManager() {
  return (
    <EntityManager<Service, ServiceInput>
      title="Serviços"
      fetchAll={listAllServices}
      create={createService}
      update={updateService}
      remove={deleteService}
      reorder={reorderServices}
      getId={(s) => s.id}
      rowTitle={(s) => pair(s.title).pt || s.slug}
      rowSubtitle={(s) => `/${s.slug} • ${s.tags.join(", ")}`}
      isPublished={(s) => s.publicado}
      previewType="service"
      emptyInput={{
        n: "", image: "", accent: "#6366f1",
        title: { pt: "", en: "" },
        tagline: { pt: "", en: "" },
        intro: { pt: "", en: "" },
        forWho: { pt: "", en: "" },
        process: [],
        includes: [],
        tags: [],
        highlights: [],
        stack: [],
        projects: [],
        faq: [],
        metaTitle: { pt: "", en: "" },
        metaDescription: { pt: "", en: "" },
        publicado: true,
      }}
      toInput={(s) => ({
        n: s.n ?? "",
        image: s.image ?? "",
        accent: s.accent ?? "#6366f1",
        title: pair(s.title),
        tagline: pair(s.tagline),
        intro: pair(s.intro),
        forWho: pair(s.forWho),
        process: s.process.map((p) => ({ title: pair(p.title), desc: pair(p.desc) })),
        includes: s.includes.map((it) => pair(it)),
        tags: s.tags,
        highlights: s.highlights.map((h) => ({ value: pair(h.value), label: pair(h.label) })),
        stack: s.stack.map((g) => ({ label: pair(g.label), items: g.items })),
        projects: s.projects,
        faq: s.faq.map((f) => ({ q: pair(f.q), a: pair(f.a) })),
        metaTitle: pair(s.metaTitle),
        metaDescription: pair(s.metaDescription),
        publicado: s.publicado,
      })}
      toPreview={(s): PreviewData => ({
        title: typeof s.title === "string" ? s.title : s.title?.pt || s.title?.en || "Serviço",
        subtitle: typeof s.tagline === "string" ? s.tagline : s.tagline?.pt || s.tagline?.en || "",
        description: typeof s.intro === "string" ? s.intro : s.intro?.pt || s.intro?.en || "",
        image: s.image,
        published: s.publicado,
        tags: s.tags,
        url: `/services/${s.slug}`,
      })}
      renderForm={(input, set) => {
        const process = input.process;
        const includes = input.includes;
        const highlights = input.highlights ?? [];
        const stack = input.stack ?? [];
        const projects = input.projects ?? [];
        const faq = input.faq ?? [];

        return (
          <>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Número (ex.: 01)">
                <TextInput
                  value={input.n ?? ""}
                  onChange={(n) => set({ n })}
                  placeholder="01"
                />
              </Field>
              <Field label="Cor de destaque">
                <TextInput
                  value={input.accent ?? ""}
                  onChange={(accent) => set({ accent })}
                  placeholder="#6366f1"
                />
              </Field>
            </div>

            <ImageField
              label="Imagem do serviço"
              value={input.image ?? ""}
              onChange={(image) => set({ image })}
              helpText="Imagem representativa do serviço"
            />

            <Bilingual
              label="Título do serviço"
              value={input.title}
              onChange={(title) => set({ title })}
              placeholder={{
                pt: "Ex: Criação de Sites",
                en: "Ex: Website Creation"
              }}
            />

            <Bilingual
              label="Tagline / slogan"
              value={input.tagline ?? { pt: "", en: "" }}
              onChange={(tagline) => set({ tagline })}
              placeholder={{
                pt: "Ex: Sites profissionais que convertem",
                en: "Ex: Professional websites that convert"
              }}
            />

            <Bilingual
              label="Introdução"
              value={input.intro ?? { pt: "", en: "" }}
              onChange={(intro) => set({ intro })}
              multiline
              placeholder={{
                pt: "Descreva o serviço e seus benefícios...",
                en: "Describe the service and its benefits..."
              }}
            />

            <Bilingual
              label="Para quem é este serviço"
              value={input.forWho ?? { pt: "", en: "" }}
              onChange={(forWho) => set({ forWho })}
              multiline
              placeholder={{
                pt: "Ex: Ideal para empresas que querem...",
                en: "Ex: Ideal for companies that want..."
              }}
            />

            {/* Processo */}
            <div className="space-y-4 rounded-2xl border border-foreground/10 p-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold uppercase tracking-widest text-muted">
                  Processo (etapas do trabalho)
                </h4>
                <button
                  type="button"
                  onClick={() => set({
                    process: [...process, { title: { pt: "", en: "" }, desc: { pt: "", en: "" } }]
                  })}
                  className="flex items-center gap-2 rounded-xl border border-foreground/15 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-foreground/5"
                >
                  <Plus className="h-3 w-3" /> Adicionar etapa
                </button>
              </div>

              <div className="space-y-4">
                {process.map((step, i) => (
                  <div key={i} className="rounded-xl border border-foreground/10 bg-surface p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-muted">Etapa {i + 1}</span>
                      <button
                        type="button"
                        onClick={() => set({ process: process.filter((_, idx) => idx !== i) })}
                        className="rounded-lg p-1.5 text-muted transition-colors hover:bg-red-500/10 hover:text-red-500"
                        aria-label="Remover etapa"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <Bilingual
                      label="Título da etapa"
                      value={step.title}
                      onChange={(title) => set({ process: process.map((p, idx) => (idx === i ? { ...p, title } : p)) })}
                      placeholder={{
                        pt: "Ex: Análise e planejamento",
                        en: "Ex: Analysis and planning"
                      }}
                    />
                    <Bilingual
                      label="Descrição da etapa"
                      value={step.desc}
                      onChange={(desc) => set({ process: process.map((p, idx) => (idx === i ? { ...p, desc } : p)) })}
                      multiline
                      placeholder={{
                        pt: "O que acontece nesta etapa...",
                        en: "What happens in this step..."
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* O que inclui */}
            <div className="space-y-4 rounded-2xl border border-foreground/10 p-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold uppercase tracking-widest text-muted">
                  O que inclui
                </h4>
                <button
                  type="button"
                  onClick={() => set({ includes: [...includes, { pt: "", en: "" }] })}
                  className="flex items-center gap-2 rounded-xl border border-foreground/15 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-foreground/5"
                >
                  <Plus className="h-3 w-3" /> Adicionar item
                </button>
              </div>

              <div className="space-y-3">
                {includes.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-xl border border-foreground/10 bg-surface p-3">
                    <div className="flex-1">
                      <Bilingual
                        label={`Item ${i + 1}`}
                        value={item}
                        onChange={(v) => set({ includes: includes.map((it, idx) => (idx === i ? v : it)) })}
                        placeholder={{
                          pt: "Ex: Design responsivo",
                          en: "Ex: Responsive design"
                        }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => set({ includes: includes.filter((_, idx) => idx !== i) })}
                      className="rounded-lg p-2 text-muted transition-colors hover:bg-red-500/10 hover:text-red-500"
                      aria-label="Remover item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Destaques */}
            <ListBlock
              title="Destaques (até 3)"
              addLabel="Adicionar destaque"
              onAdd={() => set({ highlights: [...highlights, { value: { ...EMPTY }, label: { ...EMPTY } }] })}
            >
              {highlights.map((h, i) => (
                <ItemCard key={i} label={`Destaque ${i + 1}`} onRemove={() => set({ highlights: highlights.filter((_, idx) => idx !== i) })}>
                  <Bilingual
                    label="Valor em destaque"
                    value={h.value}
                    onChange={(value) => set({ highlights: highlights.map((x, idx) => (idx === i ? { ...x, value } : x)) })}
                    placeholder={{ pt: "Ex: Offline-first", en: "Ex: Offline-first" }}
                  />
                  <Bilingual
                    label="Legenda"
                    value={h.label}
                    onChange={(label) => set({ highlights: highlights.map((x, idx) => (idx === i ? { ...x, label } : x)) })}
                    placeholder={{ pt: "Ex: PWA com service worker", en: "Ex: PWA with service worker" }}
                  />
                </ItemCard>
              ))}
            </ListBlock>

            {/* Stack por camada */}
            <ListBlock
              title="Stack que uso (por camada)"
              addLabel="Adicionar camada"
              onAdd={() => set({ stack: [...stack, { label: { ...EMPTY }, items: [] }] })}
            >
              {stack.map((g, i) => (
                <ItemCard key={i} label={`Camada ${i + 1}`} onRemove={() => set({ stack: stack.filter((_, idx) => idx !== i) })}>
                  <Bilingual
                    label="Nome da camada"
                    value={g.label}
                    onChange={(label) => set({ stack: stack.map((x, idx) => (idx === i ? { ...x, label } : x)) })}
                    placeholder={{ pt: "Ex: Dados", en: "Ex: Data" }}
                  />
                  <TagsInput
                    label="Tecnologias (viram link p/ /work?tech= quando há projeto com elas)"
                    value={g.items}
                    onChange={(items) => set({ stack: stack.map((x, idx) => (idx === i ? { ...x, items } : x)) })}
                    placeholder="Next.js, Prisma..."
                  />
                </ItemCard>
              ))}
            </ListBlock>

            {/* Projetos relacionados */}
            <div className="space-y-3 rounded-2xl border border-foreground/10 p-4">
              <h4 className="text-sm font-semibold uppercase tracking-widest text-muted">
                Onde já fiz isso (projetos) — {projects.length} selecionado(s)
              </h4>
              <div className="grid max-h-64 gap-1 overflow-y-auto sm:grid-cols-2">
                {projetos.map((proj) => {
                  const checked = projects.includes(proj.id);
                  return (
                    <label key={proj.id} className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-foreground/5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          set({ projects: checked ? projects.filter((id) => id !== proj.id) : [...projects, proj.id] })
                        }
                      />
                      {proj.nome}
                    </label>
                  );
                })}
              </div>
            </div>

            {/* FAQ */}
            <ListBlock
              title="Perguntas frequentes"
              addLabel="Adicionar pergunta"
              onAdd={() => set({ faq: [...faq, { q: { ...EMPTY }, a: { ...EMPTY } }] })}
            >
              {faq.map((f, i) => (
                <ItemCard key={i} label={`Pergunta ${i + 1}`} onRemove={() => set({ faq: faq.filter((_, idx) => idx !== i) })}>
                  <Bilingual
                    label="Pergunta"
                    value={f.q}
                    onChange={(q) => set({ faq: faq.map((x, idx) => (idx === i ? { ...x, q } : x)) })}
                  />
                  <Bilingual
                    label="Resposta"
                    value={f.a}
                    multiline
                    onChange={(a) => set({ faq: faq.map((x, idx) => (idx === i ? { ...x, a } : x)) })}
                  />
                </ItemCard>
              ))}
            </ListBlock>

            <TagsInput
              label="Tags do serviço"
              value={input.tags}
              onChange={(tags) => set({ tags })}
              placeholder="desenvolvimento, design, e-commerce..."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Bilingual
                label="Meta título (SEO)"
                value={input.metaTitle ?? { pt: "", en: "" }}
                onChange={(metaTitle) => set({ metaTitle })}
                placeholder={{
                  pt: "Título para aparecer no Google",
                  en: "Title to appear on Google"
                }}
              />
              <Bilingual
                label="Meta descrição (SEO)"
                value={input.metaDescription ?? { pt: "", en: "" }}
                onChange={(metaDescription) => set({ metaDescription })}
                multiline
                placeholder={{
                  pt: "Descrição para aparecer no Google",
                  en: "Description to appear on Google"
                }}
              />
            </div>

            <Checkbox
              label="Serviço publicado"
              checked={input.publicado}
              onChange={(publicado) => set({ publicado })}
              helpText="Serviços publicados aparecerão na página de serviços"
            />
          </>
        );
      }}
    />
  );
}

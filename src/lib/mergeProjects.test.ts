import { describe, expect, it } from "vitest";
import { enrichFromLocal, withLocalProjects } from "./mergeProjects";

describe("enrichFromLocal", () => {
  const local = [
    {
      id: "sistema-up",
      nome: "Sistema UP",
      imagem: "/local.webp",
      desafios: ["d1"],
      links: { verProjeto: "https://up.example", github: "https://gh.example" },
    },
  ];

  it("mantém o conteúdo rico e o id textual do local; a API sobrepõe o que tem", () => {
    const api = { id: 7, slug: "sistema-up", nome: "Sistema UP", imagem: "/api.webp", links: { verProjeto: "https://novo.example", github: undefined } };
    const out = enrichFromLocal(api as never, local);
    expect(out.id).toBe("sistema-up");
    expect(out.imagem).toBe("/api.webp");
    expect(out.desafios).toEqual(["d1"]);
    expect(out.links).toEqual({ verProjeto: "https://novo.example", github: "https://gh.example" });
  });

  it("campo ausente/undefined na API não apaga o valor local", () => {
    const out = enrichFromLocal({ nome: "Sistema UP", imagem: undefined } as never, local);
    expect(out.imagem).toBe("/local.webp");
  });

  it("projeto só da API passa como está", () => {
    const api = { id: 9, nome: "Novo", links: {} };
    expect(enrichFromLocal(api as never, local)).toBe(api);
  });
});

describe("withLocalProjects", () => {
  it("mantém a versão da API e adiciona só os locais ausentes, na frente", () => {
    const api = [{ nome: "Silver Ocean", from: "api" }];
    const local = [
      { nome: "Silver Ocean", from: "local" },
      { nome: "Sistema UP", from: "local" },
    ];
    expect(withLocalProjects(api, local)).toEqual([
      { nome: "Sistema UP", from: "local" },
      { nome: "Silver Ocean", from: "api" },
    ]);
  });
});

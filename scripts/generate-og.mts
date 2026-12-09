// Gera imagens de compartilhamento (Open Graph) 1200×630 em JPG — formato que
// LinkedIn/WhatsApp/X exibem sem surpresa (WebP falha em alguns).
// Lê cases e serviços dos próprios dados. Uso: npx tsx scripts/generate-og.mts
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { getCaseStudy, caseStudySlugs } from "../src/data/projects";
import { services } from "../src/data/services";
import { certificates, certificateSlugs } from "../src/data/certificates";

// [origem, nome, encaixe]: prints recortados pelo topo; certificado (documento) inteiro.
const jobs: [string, string, "cover" | "contain"][] = [["/MetaTag.webp", "default", "cover"]];
for (const s of services) jobs.push([s.image, `service-${s.slug}`, "cover"]);
for (const slug of caseStudySlugs) {
  const p = getCaseStudy(slug);
  if (p?.imagem) jobs.push([p.imagem, `case-${slug}`, "cover"]);
}
certificates.forEach((c, i) => jobs.push([c.image, `certificate-${certificateSlugs[i]}`, "contain"]));

await mkdir("public/og", { recursive: true });
for (const [src, name, fit] of jobs) {
  await sharp(`public${src}`)
    .resize(1200, 630, { fit, position: "top", background: "#0a0a0a" })
    .flatten({ background: "#0a0a0a" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`public/og/${name}.jpg`);
  console.log(`og/${name}.jpg`);
}

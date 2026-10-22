import { ClimUp } from '@/components/widgets/ClimUp';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { FeaturedWork } from '@/components/sections/FeaturedWork';
import { Timeline } from '@/components/sections/Timeline';
import { Skills } from '@/components/sections/Skills';
import { StackShowcase } from '@/components/sections/StackShowcase';
import { Testimonials } from '@/components/sections/Testimonials';
import type { FeaturedProject } from '@/components/sections/FeaturedWork';
import { projetos } from '@/data/projects';

// Server component: resolve aqui o que a home precisa dos projetos e manda só
// esses campos aos componentes client (o arquivo inteiro não entra no bundle).
// Destaques entram sempre; os demais só com site no ar (o hover mostra o site real).
const FEATURED_POOL: FeaturedProject[] = projetos
  .filter((p) => p.destaque || p.links.verProjeto)
  .map((p) => ({
    nome: p.nome,
    imagem: p.imagem,
    destaque: p.destaque,
    tecnologias: p.tecnologias.slice(0, 2),
    links: { verProjeto: p.links.verProjeto },
  }));
const STACK_PROJECTS = projetos.map(({ id, nome, tecnologias }) => ({ id, nome, tecnologias }));

export function MainSection() {
  return (
    <>
      <Hero />
      <Services />
      <FeaturedWork pool={FEATURED_POOL} />
      <Testimonials />
      <Timeline />
      <Skills />
      <StackShowcase projetos={STACK_PROJECTS} />
      <ClimUp />
    </>
  );
}

export default MainSection;

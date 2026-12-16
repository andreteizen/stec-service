import type { Metadata } from "next";
import Image from "next/image";
import { setores, servicos } from "@/components/site-content";
import { ContactBanner, PageIntro } from "@/components/site-ui";

export const metadata: Metadata = { title: "Áreas de atuação" };

export default function Projetos() {
  return (
    <>
      <PageIntro label="Áreas de atuação" title="Engenharia para energia renovável." description="Soluções para usinas hidrelétricas, solares e eólicas, além de subestações de energia." />
      <section className="section shell" aria-labelledby="setores-title">
        <p className="eyebrow">Setores atendidos</p>
        <h2 id="setores-title">Fontes de energia</h2>
        <div className="sector-grid detail-grid">
          {setores.map((setor, index) => (
            <article className="sector-card" id={setor.id} key={setor.id}>
              <div className="sector-photo">
                <Image src={setor.imagem} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" />
                <span className="sector-index">0{index + 1}</span>
              </div>
              <div className="sector-copy"><div><h3>{setor.nome}</h3><p>{setor.descricao}</p></div></div>
            </article>
          ))}
        </div>
      </section>
      <section className="section about-section" aria-labelledby="servicos-title">
        <div className="shell">
          <p className="eyebrow">Especialidades</p>
          <h2 id="servicos-title">Serviços de engenharia</h2>
          <ol className="service-grid">
            {servicos.map(({ nome, descricao }, index) => (
              <li key={nome}><span aria-hidden="true">0{index + 1}</span><h3>{nome}</h3><p>{descricao}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}

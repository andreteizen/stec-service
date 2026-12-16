import type { Metadata } from "next";
import Image from "next/image";
import { ContactBanner, PageIntro } from "@/components/site-ui";

export const metadata: Metadata = { title: "A STEC" };

export default function Sobre() {
  return (
    <>
      <PageIntro label="A STEC Engenharia" title="Nossa trajetória no setor elétrico." description="Fundada em 2010, a STEC atua da concepção à operação de empreendimentos energéticos." />
      <section className="section shell split-panel" aria-labelledby="historia-title">
        <div className="about-copy">
          <p className="eyebrow">Nossa história</p>
          <h2 id="historia-title">De Tucuruí às novas fontes de energia.</h2>
          <p>A STEC foi fundada por profissionais experientes do setor elétrico brasileiro. Seu primeiro projeto foi na Usina de Tucuruí, no Pará, com foco em comissionamento.</p>
          <p>Com a expansão para os setores solar e eólico, a empresa passou a oferecer também projetos de engenharia, estudos de conexão e proteção, gestão de obras e manutenção de subestações.</p>
        </div>
        <div className="about-photo">
          <Image src="/hidreletrica.webp" alt="Barragem de uma usina hidrelétrica" fill sizes="(max-width: 760px) 100vw, 50vw" />
        </div>
      </section>
      <ContactBanner />
    </>
  );
}

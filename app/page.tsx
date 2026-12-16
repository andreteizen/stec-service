import Image from "next/image";
import Link from "next/link";
import { setores } from "@/components/site-content";
import { Arrow, ContactBanner } from "@/components/site-ui";

export default function Home() {
  return (
    <>
      <section className="hero dark-section">
        <Image src="/eolica.webp" alt="" fill sizes="(max-width: 760px) 100vw, 75vw" className="hero-image" preload unoptimized />
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Engenharia para o setor elétrico</p>
            <h1>Engenharia que<br className="hero-break" /> move a energia<span>.</span></h1>
            <p className="hero-description">Projetos, comissionamento e soluções integradas para usinas hidrelétricas, solares e eólicas.</p>
            <div className="hero-actions">
              <Link href="/projetos" className="button button-light">Conheça nossa atuação <Arrow /></Link>
              <Link href="/contato" className="button button-outline">Fale com a equipe</Link>
            </div>
          </div>
          <p className="hero-caption"><span>03</span> Geração eólica</p>
        </div>
      </section>

      <section className="metrics" aria-label="A STEC em números">
        <dl className="shell metrics-grid">
          <div><dt>Fundação da STEC</dt><dd>2010</dd></div>
          <div><dt>Capacidade instalada</dt><dd>12 <span>GW</span></dd></div>
          <div><dt>Fontes renováveis atendidas</dt><dd>03</dd></div>
        </dl>
      </section>

      <section className="section shell" aria-labelledby="setores-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Áreas de atuação</p>
            <h2 id="setores-title">Três fontes, uma<br className="hero-break" /> especialidade: energia.</h2>
          </div>
          <p>Atuamos da concepção do projeto à operação, com serviços de engenharia para geração, transmissão e distribuição de energia.</p>
        </div>
        <div className="sector-grid">
          {setores.map((setor, index) => (
            <Link href={`/projetos#${setor.id}`} className="sector-card" key={setor.id}>
              <div className="sector-photo">
                <Image src={setor.imagem} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" />
                <span className="sector-index">0{index + 1}</span>
              </div>
              <div className="sector-copy">
                <div><h3>{setor.nome}</h3><p>{setor.descricao}</p></div>
                <span className="card-arrow"><Arrow /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section about-section" aria-labelledby="sobre-title">
        <div className="shell split-panel">
          <div className="about-photo">
            <Image src="/subestacao.webp" alt="Equipamentos e estruturas de uma subestação de energia" fill sizes="(max-width: 760px) 100vw, 50vw" />
          </div>
          <div className="about-copy">
            <p className="eyebrow">A STEC Engenharia</p>
            <h2 id="sobre-title">Do comissionamento à operação.</h2>
            <p>Fundada em 2010 por profissionais do setor elétrico, a STEC iniciou sua trajetória na Usina de Tucuruí. Desde então, ampliou sua atuação para projetos solares e eólicos, estudos técnicos, gestão de obras e manutenção de subestações.</p>
            <Link className="text-link" href="/sobre">Conheça nossa história <Arrow /></Link>
          </div>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}

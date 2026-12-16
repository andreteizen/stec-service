import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { contato } from "@/components/site-content";
import { PageIntro } from "@/components/site-ui";

export const metadata: Metadata = { title: "Contato" };

export default function Contato() {
  return (
    <>
      <PageIntro label="Contato" title="Fale com a STEC." description="Conte-nos sobre seu projeto e o serviço de engenharia de que precisa." />
      <section className="section shell contact-grid" aria-labelledby="contact-title">
        <div>
          <p className="eyebrow">Canais de atendimento</p>
          <h2 id="contact-title">Converse com nossa equipe</h2>
          <address className="contact-details">
            <div><strong>E-mail</strong><a href={`mailto:${contato.email}`}>{contato.email}</a></div>
            <div><strong>Telefone</strong><a href={contato.telefoneHref}>{contato.telefone}</a></div>
            <div><strong>Escritório</strong><span>{contato.rua}<br />{contato.cidade}</span></div>
          </address>
        </div>
        <ContactForm />
      </section>
    </>
  );
}

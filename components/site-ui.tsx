import Link from "next/link";

export function Arrow() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  );
}

export function PageIntro({ label, title, description }: { label: string; title: string; description: string }) {
  return (
    <section className="page-intro dark-section">
      <div className="shell">
        <p className="eyebrow">{label}</p>
        <h1>{title}</h1>
        <p className="page-description">{description}</p>
      </div>
    </section>
  );
}

export function ContactBanner() {
  return (
    <section className="contact-banner dark-section">
      <div className="shell banner-inner">
        <div>
          <p className="eyebrow">Converse com nossa equipe</p>
          <h2>Vamos falar sobre o seu projeto?</h2>
        </div>
        <Link href="/contato" className="button button-light">Entre em contato <Arrow /></Link>
      </div>
    </section>
  );
}

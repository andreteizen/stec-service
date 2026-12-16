import Image from "next/image";
import Link from "next/link";
import { contato } from "./site-content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Link href="/">
              <Image src="/stec-logo-branco.png" alt="STEC Engenharia — início" width={379} height={157} className="site-logo" unoptimized />
            </Link>
            <p className="footer-description">Engenharia e comissionamento para o setor elétrico.</p>
          </div>
          <div>
            <h2>Institucional</h2>
            <ul>
              <li><Link href="/sobre">A STEC</Link></li>
              <li><Link href="/projetos">Áreas de atuação</Link></li>
              <li><Link href="/contato">Contato</Link></li>
            </ul>
          </div>
          <div>
            <h2>Contato</h2>
            <address>
              <a href={`mailto:${contato.email}`}>{contato.email}</a>
              <a href={contato.telefoneHref}>{contato.telefone}</a>
              <span>{contato.rua} · Duartina – SP</span>
            </address>
          </div>
        </div>
        <p className="footer-legal">© STEC Engenharia. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

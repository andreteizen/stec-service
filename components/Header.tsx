"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Arrow } from "./site-ui";

const links = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "A STEC" },
  { href: "/projetos", label: "Áreas de atuação" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="shell header-inner">
        <Link href="/" onClick={() => setOpen(false)}>
          <Image src="/stec-logo-branco.png" alt="STEC Engenharia — início" width={379} height={157} className="site-logo" unoptimized />
        </Link>
        <button ref={toggle} type="button" className="menu-toggle" aria-controls="site-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Fechar" : "Menu"}
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d={open ? "m6 6 12 12M18 6 6 18" : "M3 7h18M3 12h18M3 17h18"} />
          </svg>
        </button>
        <nav id="site-nav" aria-label="Menu principal" className={`site-nav${open ? " is-open" : ""}`}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </nav>
        <Link className="button button-outline header-cta" href="/contato">Fale com a STEC <Arrow /></Link>
      </div>
    </header>
  );
}

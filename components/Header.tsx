"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre" },
  { href: "/projetos", label: "Projetos" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <Link href="/" onClick={() => setOpen(false)}>
          <Image src="/logo.png" alt="STEC Service" width={140} height={79} className="h-14 w-auto" priority />
        </Link>

        <button className="md:hidden p-2 text-navy" onClick={() => setOpen(!open)} aria-label="Menu">
          ☰
        </button>

        <nav className={`${open ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-1 bg-white p-4 shadow md:static md:flex md:w-auto md:flex-row md:gap-6 md:p-0 md:shadow-none`}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`py-2 font-medium transition hover:text-accent ${
                path === l.href ? "text-accent md:border-b-2 md:border-accent" : "text-navy"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
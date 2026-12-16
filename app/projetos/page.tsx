import type { Metadata } from "next";

export const metadata: Metadata = { title: "Projetos" };

const projetos = [
  { nome: "Usina de Tucuruí", tipo: "Hidrelétrica", local: "Pará", ano: "TODO", desc: "Nosso primeiro projeto. TODO: descreva o escopo do comissionamento." },
  { nome: "Complexo Solar TODO", tipo: "Solar fotovoltaica", local: "Nordeste", ano: "TODO", desc: "TODO: potência (MW), escopo e resultado." },
  { nome: "Complexo Solar TODO", tipo: "Solar fotovoltaica", local: "Nordeste", ano: "TODO", desc: "TODO: potência (MW), escopo e resultado." },
];

export default function Projetos() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="text-4xl font-bold text-navy">Projetos realizados</h1>
      <p className="mt-3 text-gray-600">Uma seleção das obras em que atuamos.</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projetos.map((p, i) => (
          <article key={i} className="rounded-xl border-t-4 border-accent bg-white p-6 shadow-md">
            <span className="rounded-full bg-sky px-3 py-1 text-xs text-white">{p.tipo}</span>
            <h2 className="mt-3 text-xl font-bold text-navy">{p.nome}</h2>
            <p className="mb-3 text-sm text-gray-500">{p.local} · {p.ano}</p>
            <p>{p.desc}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
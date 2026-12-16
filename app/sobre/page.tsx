import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sobre" };

const servicos = [
  "Comissionamento de usinas",
  "Energia solar e renovável",
  "Testes e ensaios elétricos",
  "Suporte técnico em campo",
];

export default function Sobre() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="text-4xl font-bold text-navy">Quem somos</h1>
      <p className="mt-6 max-w-3xl text-lg">
        Fundada em 2010 por veteranos do setor elétrico brasileiro, a STEC Service surgiu como
        especialista em comissionamento de usinas e se tornou referência nacional em energia
        renovável. Do nosso primeiro projeto, na Usina de Tucuruí, às modernas fazendas solares do
        Nordeste, construímos uma história de excelência técnica.
      </p>

      <h2 className="mt-14 text-2xl font-bold text-navy">O que fazemos</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {servicos.map((s) => (
          <li key={s} className="border-l-4 border-sky bg-soft px-5 py-4 font-medium">
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
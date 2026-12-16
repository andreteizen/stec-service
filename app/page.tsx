import Link from "next/link";

const numeros = [
  { valor: "2010", rotulo: "Ano de fundação" },
  { valor: "TODO+", rotulo: "Projetos entregues" },
  { valor: "TODO MW", rotulo: "Comissionados" },
];

export default function Home() {
  return (
    <>
      <section className="bg-linear-to-br from-navy to-brand py-28 text-white">
        <div className="mx-auto max-w-6xl px-5">
          <p className="font-bold uppercase tracking-widest text-accent">Desde 2010</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Excelência técnica em comissionamento de usinas
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/90">
            Veteranos do setor elétrico brasileiro, referência nacional em energia renovável.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projetos" className="rounded-md bg-accent px-7 py-3 font-semibold hover:brightness-110">
              Ver projetos
            </Link>
            <Link href="/contato" className="rounded-md border border-white/60 px-7 py-3 font-semibold hover:bg-white/10">
              Fale conosco
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:grid-cols-3">
        {numeros.map((n) => (
          <div key={n.rotulo} className="text-center">
            <strong className="block text-4xl text-brand">{n.valor}</strong>
            <span className="text-gray-500">{n.rotulo}</span>
          </div>
        ))}
      </section>

      <section className="bg-soft py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-bold text-navy">Do primeiro projeto às fazendas solares</h2>
          <p className="mt-4 max-w-3xl text-lg">
            Do nosso primeiro projeto, na Usina de Tucuruí, às modernas fazendas solares do Nordeste,
            construímos uma história de excelência técnica.
          </p>
        </div>
      </section>
    </>
  );
}
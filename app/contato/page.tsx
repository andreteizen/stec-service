import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contato" };

export default function Contato() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-bold text-navy">Fale conosco</h1>
        <p className="mt-4 text-lg">
          Conte-nos sobre o seu projeto. Respondemos o mais rápido possível.
        </p>
        <ul className="mt-8 space-y-2 text-gray-600">
          <li>✉ TODO@stecservice.com.br</li>
          <li>☎ (00) 00000-0000</li>
          <li>📍 TODO cidade/UF</li>
        </ul>
      </div>
      <ContactForm />
    </div>
  );
}
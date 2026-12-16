import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const description = "Engenharia, comissionamento e soluções integradas para usinas hidrelétricas, solares e eólicas desde 2010.";

export const metadata: Metadata = {
  title: { default: "STEC Engenharia | Comissionamento e soluções em energia", template: "%s | STEC Engenharia" },
  description,
  openGraph: { title: "STEC Engenharia", description, locale: "pt_BR", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <a href="#conteudo" className="skip-link">Ir para o conteúdo</a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

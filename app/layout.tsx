import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "STEC Service | Comissionamento de usinas", template: "%s | STEC Service" },
  description:
    "Desde 2010, referência nacional em comissionamento de usinas e energia renovável.",
  openGraph: { images: ["/logo.jpg"], locale: "pt_BR", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="flex min-h-screen flex-col text-slate-700 antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  const data: unknown = await request.json().catch(() => null);
  if (!data || typeof data !== "object") {
    return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
  }

  const { nome, email, telefone, mensagem, site } = {
    nome: "nome" in data && typeof data.nome === "string" ? data.nome.trim() : "",
    email: "email" in data && typeof data.email === "string" ? data.email.trim() : "",
    telefone: "telefone" in data && typeof data.telefone === "string" ? data.telefone.trim() : "",
    mensagem: "mensagem" in data && typeof data.mensagem === "string" ? data.mensagem.trim() : "",
    site: "site" in data && data.site,
  };
  if (site) return NextResponse.json({ ok: true });
  if (!nome || nome.length > 160 || nome.includes("\n") || nome.includes("\r") || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !mensagem || mensagem.length > 5000 || telefone.length > 40) {
    return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
  }

  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) {
    console.error("Serviço de e-mail do formulário não configurado.");
    return NextResponse.json({ error: "Envio indisponível" }, { status: 503 });
  }

  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: CONTACT_FROM,
    to: CONTACT_TO,
    replyTo: email,
    subject: `Novo contato pelo site: ${nome}`,
    text: `Nome: ${nome}\nE-mail: ${email}\nTelefone: ${telefone || "-"}\n\nMensagem:\n${mensagem}`,
  });

  if (error) {
    console.error("Falha no envio do formulário:", error.name);
    return NextResponse.json({ error: "Falha no envio" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

export async function POST(req: Request) {
  const { nome, email, telefone, mensagem, site } = await req.json();

  if (site) return NextResponse.json({ ok: true }); // bot
  if (!nome || !email || !mensagem || mensagem.length > 5000) {
    return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
  }

  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM!,
    to: process.env.CONTACT_TO!,
    replyTo: email,
    subject: `Novo contato pelo site: ${nome}`,
    html: `
      <p><b>Nome:</b> ${esc(nome)}</p>
      <p><b>E-mail:</b> ${esc(email)}</p>
      <p><b>Telefone:</b> ${esc(telefone || "-")}</p>
      <p><b>Mensagem:</b><br>${esc(mensagem).replace(/\n/g, "<br>")}</p>`,
  });

  if (error) return NextResponse.json({ error: "Falha no envio" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
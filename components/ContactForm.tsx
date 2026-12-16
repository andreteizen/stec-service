"use client";
import { useState } from "react";

type Status = "idle" | "sending" | "ok" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  const input =
    "w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-sky/40";

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl bg-soft p-6">
      <input name="nome" required placeholder="Seu nome" className={input} />
      <input name="email" type="email" required placeholder="Seu e-mail" className={input} />
      <input name="telefone" placeholder="Telefone (opcional)" className={input} />
      <textarea name="mensagem" required rows={5} placeholder="Sua mensagem" className={input} />
      {/* honeypot anti-spam: humanos não veem */}
      <input name="site" tabIndex={-1} autoComplete="off" className="hidden" />

      <button
        disabled={status === "sending"}
        className="w-full rounded-md bg-navy py-3 font-semibold text-white transition hover:bg-brand disabled:opacity-60"
      >
        {status === "sending" ? "Enviando..." : "Enviar mensagem"}
      </button>

      {status === "ok" && <p className="text-green-700">Mensagem enviada! Retornaremos em breve.</p>}
      {status === "error" && <p className="text-red-600">Erro ao enviar. Tente novamente ou use o e-mail ao lado.</p>}
    </form>
  );
}
"use client";

import { useState, type FormEvent } from "react";
import { Arrow } from "./site-ui";

type Status = "idle" | "sending" | "ok" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;

    try {
      const response = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="contact-form" aria-labelledby="form-title">
      <h2 id="form-title">Envie uma mensagem</h2>
      <label>Nome <input name="nome" required autoComplete="name" maxLength={160} /></label>
      <label>E-mail <input name="email" type="email" required autoComplete="email" maxLength={254} /></label>
      <label>Telefone <span>(opcional)</span> <input name="telefone" type="tel" autoComplete="tel" maxLength={40} /></label>
      <label>Mensagem <textarea name="mensagem" required rows={5} maxLength={5000} /></label>
      <input type="text" name="site" hidden tabIndex={-1} autoComplete="off" />
      <button type="submit" className="button button-primary" disabled={status === "sending"}>
        {status === "sending" ? "Enviando…" : "Enviar mensagem"} <Arrow />
      </button>
      <div role="status">
        {status === "ok" && <p className="form-success">Mensagem enviada! Retornaremos em breve.</p>}
        {status === "error" && <p className="form-error">Não foi possível enviar a mensagem. Tente novamente ou entre em contato por e-mail.</p>}
      </div>
    </form>
  );
}

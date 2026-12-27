"use client";

import { FormEvent, useState } from "react";

type State = "idle" | "sending" | "success" | "error";
const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL;

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setMessage("");
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    try {
      if (!apiBase) throw new Error("Contact service is not configured yet.");
      const response = await fetch(`${apiBase}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"), email: form.get("email"), subject: form.get("subject"),
          message: form.get("message"), website: form.get("website"),
        }),
      });
      const data = await response.json().catch(() => null) as { message?: unknown; detail?: unknown } | null;
      if (!response.ok) throw new Error(typeof data?.detail === "string" ? data.detail : "The message could not be sent. Please try again or email Mouna directly.");
      setState("success");
      setMessage(typeof data?.message === "string" ? data.message : "Your message was sent.");
      formElement.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error && !(error instanceof TypeError) ? error.message : "Contact service is unavailable. Please try again or email Mouna directly.");
    }
  }

  return <form className="contact-form" onSubmit={submit}>
    <p className="eyebrow">SEND A MESSAGE</p>
    <div className="form-grid">
      <label>Name<input name="name" autoComplete="name" minLength={2} maxLength={100} required /></label>
      <div><label>Email<input name="email" type="email" autoComplete="email" maxLength={254} aria-describedby="contact-email-help" required /></label><p id="contact-email-help" className="form-status">Mouna will use this address to reply to you.</p></div>
    </div>
    <label>Subject<input name="subject" minLength={3} maxLength={160} required /></label>
    <label>Message<textarea name="message" minLength={10} maxLength={5000} rows={5} required /></label>
    <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
    <button className="button primary" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message ↗"}</button>
    <p className={`form-status ${state}`} role="status" aria-live="polite">{message}</p>
  </form>;
}

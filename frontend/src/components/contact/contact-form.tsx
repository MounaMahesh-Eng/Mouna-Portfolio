"use client";

import { FormEvent, useState } from "react";

type State = "idle" | "sending" | "success" | "error";
const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL;
// Web3Forms explicitly supports using this form identifier in the browser.
const web3formsAccessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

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
      if (!apiBase && !web3formsAccessKey) throw new Error("Contact service is not configured yet. Please email Mouna directly.");
      const payload = {
        name: form.get("name"), email: form.get("email"), subject: form.get("subject"),
        message: form.get("message"), website: form.get("website"),
      };
      const usingWeb3Forms = !apiBase;
      const response = await fetch(usingWeb3Forms ? "https://api.web3forms.com/submit" : `${apiBase}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(usingWeb3Forms ? {
          access_key: web3formsAccessKey,
          subject: "New message from Mouna's portfolio",
          name: payload.name,
          email: payload.email,
          visitor_subject: payload.subject,
          message: payload.message,
          botcheck: Boolean(form.get("botcheck") || payload.website),
        } : payload),
      });
      const data = await response.json().catch(() => null) as { success?: unknown; message?: unknown; detail?: unknown } | null;
      if (!response.ok) throw new Error(typeof data?.detail === "string" ? data.detail : "The message could not be sent. Please try again or email Mouna directly.");
      if (usingWeb3Forms && data?.success !== true) throw new Error("The message could not be sent. Please try again or email Mouna directly.");
      setState("success");
      setMessage(usingWeb3Forms ? "Your message was sent. Thank you!" : typeof data?.message === "string" ? data.message : "Your message was sent.");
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
    <label className="honeypot" aria-hidden="true">Leave this unchecked<input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" /></label>
    {!apiBase && web3formsAccessKey && <p className="form-status">Messages are sent using Web3Forms.</p>}
    <button className="button primary" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message ↗"}</button>
    <p className={`form-status ${state}`} role="status" aria-live="polite">{message}</p>
  </form>;
}

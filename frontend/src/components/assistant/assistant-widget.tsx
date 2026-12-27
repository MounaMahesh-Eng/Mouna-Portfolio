"use client";

import { Bot, RotateCcw, Send, Sparkles, X } from "lucide-react";
import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";
import { quickAnswer, suggestedQuestions } from "./quick-answers";
import { MessageContent } from "./message-content";
import "./assistant.css";

type ChatMessage = { role: "user" | "assistant"; content: string; label?: string; sources?: string[] };
const greeting: ChatMessage = { role: "assistant", content: "Hi! I'm Mouna's portfolio assistant. Ask about her education, skills, projects, or how to get in touch." };
const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL;
const messageLimit = 30;

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([greeting]);
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState("");
  const messagesRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const requestRef = useRef<AbortController | null>(null);
  const generationRef = useRef(0);

  useEffect(() => () => { generationRef.current += 1; requestRef.current?.abort(); }, []);
  useEffect(() => {
    if (!open) return;
    // Avoid opening the software keyboard immediately on touch devices.
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) inputRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); launcherRef.current?.focus(); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);
  useEffect(() => {
    if (open && messagesRef.current) messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
  }, [open, messages, busy]);

  async function ask(questionInput: string) {
    const question = questionInput.trim();
    if (!question || busy || requestRef.current) return;
    const generation = ++generationRef.current;
    const controller = new AbortController();
    requestRef.current = controller;
    const history = messages.filter((message) => message.role === "user" || !message.label).map(({ role, content }) => ({ role, content })).slice(-10);
    setMessages((current) => [...current, { role: "user" as const, content: question }].slice(-messageLimit));
    setDraft("");
    setBusy(true);
    let timedOut = false;
    const timer = window.setTimeout(() => { timedOut = true; controller.abort(); }, 18000);
    const makeQuickAnswer = () => ({ role: "assistant" as const, content: quickAnswer(question), label: "Quick answer · no AI model" });
    let reply: ChatMessage;
    try {
      if (!apiBase) {
        reply = makeQuickAnswer();
      } else {
        const response = await fetch(`${apiBase}/ai/chat`, {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: question, history }), signal: controller.signal,
        });
        if (response.status === 429) {
          reply = { role: "assistant", content: "Too many questions right now. Please wait a moment and try again.", label: "Please wait" };
        } else if (response.status >= 500) {
          reply = makeQuickAnswer();
        } else if (!response.ok) {
          reply = { role: "assistant", content: "I couldn't process that question. Please try again.", label: "Request error" };
        } else {
          const data: unknown = await response.json();
          if (typeof data !== "object" || data === null || !("answer" in data) || typeof data.answer !== "string" || !data.answer.trim()) throw new Error("Invalid assistant response");
          const sources = "sources" in data && Array.isArray(data.sources) ? data.sources.filter((source): source is string => typeof source === "string").slice(0, 5) : [];
          reply = { role: "assistant", content: data.answer.slice(0, 4000), sources, label: "Assistant response" };
        }
      }
    } catch {
      if (generation !== generationRef.current || (controller.signal.aborted && !timedOut)) return;
      reply = makeQuickAnswer();
    } finally {
      window.clearTimeout(timer);
      if (generation === generationRef.current) { requestRef.current = null; setBusy(false); }
    }
    if (generation === generationRef.current) setMessages((current) => [...current, reply].slice(-messageLimit));
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) { event.preventDefault(); void ask(draft); }
  function resetConversation() {
    generationRef.current += 1;
    requestRef.current?.abort();
    requestRef.current = null;
    setBusy(false);
    setMessages([greeting]);
    setDraft("");
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) inputRef.current?.focus();
  }
  function closeAssistant() { setOpen(false); launcherRef.current?.focus(); }

  return <>
    <button ref={launcherRef} className="assistant-launcher" type="button" aria-label="Ask Mouna AI" aria-expanded={open} aria-controls="assistant-panel" onClick={() => setOpen((current) => !current)}><Bot size={19} aria-hidden="true" /><span>Ask Mouna AI</span></button>
    {open && <section id="assistant-panel" className="assistant-panel" role="dialog" aria-modal="false" aria-labelledby="assistant-title">
      <header><div className="assistant-avatar" aria-hidden="true"><picture><source media="(prefers-reduced-motion: reduce)" srcSet="/images/mouna-assistant-hologram-still.png" /><Image src="/images/mouna-assistant-hologram.gif" alt="" width={64} height={64} unoptimized /></picture></div><div><strong id="assistant-title">Mouna AI</strong><span>Explore my portfolio</span></div><button type="button" aria-label="Reset conversation" title="Reset conversation" onClick={resetConversation}><RotateCcw size={16} aria-hidden="true" /></button><button type="button" aria-label="Close assistant" onClick={closeAssistant}><X size={18} aria-hidden="true" /></button></header>
      <div ref={messagesRef} className="assistant-messages" role="log" aria-label="Conversation" tabIndex={0} aria-live="polite" aria-relevant="additions">{messages.map((item, index) => <article className={`chat-message ${item.role}`} key={`${item.role}-${index}`}><span className="sr-only">{item.role === "user" ? "You: " : "Mouna AI: "}</span><p>{item.role === "assistant" ? <MessageContent content={item.content} /> : item.content}</p>{item.label && <small>{item.label}</small>}{item.sources?.length ? <small>Sources: {item.sources.join(", ")}</small> : null}</article>)}</div>
      {busy && <p className="chat-loading" role="status">Thinking…</p>}
      <div className="assistant-suggestions" aria-label="Suggested questions"><span><Sparkles size={13} aria-hidden="true" /> TRY ASKING</span><div>{suggestedQuestions.map((question) => <button type="button" key={question} disabled={busy} onClick={() => void ask(question)}>{question}</button>)}</div></div>
      <form className="assistant-compose" onSubmit={sendMessage}><label className="sr-only" htmlFor="assistant-message">Ask a question</label><input ref={inputRef} id="assistant-message" value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={1000} placeholder="Ask about Mouna’s work…" disabled={busy} /><button type="submit" aria-label="Send message" disabled={busy || !draft.trim()}><Send size={16} aria-hidden="true" /></button></form>
      <p className="assistant-disclosure">Answers use portfolio details. Quick answers are not generated by AI.</p>
    </section>}
  </>;
}

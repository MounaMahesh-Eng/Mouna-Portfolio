"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import Image from "next/image";

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL;

export function SentimentPanel() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setStatus("");
    try {
      if (!apiBase) throw new Error("Inference API is not configured.");
      const response = await fetch(`${apiBase}/ml/sentiment`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) });
      const result = await response.json() as { detail?: string; label?: string; confidence?: number };
      if (!response.ok) throw new Error(result.detail ?? "Sentiment inference is unavailable.");
      setStatus(`${result.label ?? "Prediction"}${typeof result.confidence === "number" ? ` · ${(result.confidence * 100).toFixed(1)}% confidence` : ""}`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Sentiment inference is unavailable.");
    } finally { setBusy(false); }
  }

  return <form className="lab-form" onSubmit={submit}><label className="sr-only" htmlFor="sentiment-text">Text for sentiment analysis</label><textarea id="sentiment-text" value={text} onChange={(event) => setText(event.target.value)} maxLength={5000} rows={3} placeholder="Enter text to analyze…" required /><button type="submit" disabled={busy || !text.trim()}>{busy ? "Checking…" : "Analyze text"}</button>{status && <p role="status">{status}</p>}</form>;
}

export function ImageClassificationPanel() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  function chooseFile(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0] ?? null;
    setStatus("");
    setFile(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview("");
    if (!selected) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(selected.type) || selected.size > 5 * 1024 * 1024) {
      setStatus("Choose a PNG, JPEG, or WebP image up to 5 MB.");
      event.target.value = "";
      return;
    }
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) return;
    setBusy(true);
    setStatus("");
    try {
      if (!apiBase) throw new Error("Inference API is not configured.");
      const body = new FormData();
      body.append("image", file);
      const response = await fetch(`${apiBase}/ml/image-classification`, { method: "POST", body });
      const result = await response.json() as { detail?: string; labels?: string[] };
      if (!response.ok) throw new Error(result.detail ?? "Image classification is unavailable.");
      setStatus(result.labels?.join(", ") ?? "No labels returned.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Image classification is unavailable.");
    } finally { setBusy(false); }
  }

  return <form className="lab-form" onSubmit={submit}><label className="file-picker">Select image<input type="file" accept="image/png,image/jpeg,image/webp" onChange={chooseFile} /></label>{preview && <Image className="image-preview" src={preview} alt="Selected image preview" width={320} height={200} unoptimized />}{file && <button type="submit" disabled={busy}>{busy ? "Checking…" : "Classify image"}</button>}{status && <p role="status">{status}</p>}</form>;
}

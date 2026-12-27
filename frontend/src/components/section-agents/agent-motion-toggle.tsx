"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import "./agent-motion-toggle.css";

const preferenceKey = "mouna-agents-paused";

export function AgentMotionToggle() {
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    const media = typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
    let savedPaused = false;

    try {
      savedPaused = window.localStorage.getItem(preferenceKey) === "true";
    } catch {
      // The button still works for this visit if storage is unavailable.
    }

    const syncPreference = () => {
      const reduced = media?.matches ?? false;
      setReducedMotion(reduced);
      document.documentElement.dataset.agentsPaused = String(pausedRef.current || reduced);
    };
    const initialSync = window.setTimeout(() => {
      pausedRef.current = savedPaused;
      setPaused(savedPaused);
      syncPreference();
    }, 0);
    media?.addEventListener("change", syncPreference);
    return () => {
      window.clearTimeout(initialSync);
      media?.removeEventListener("change", syncPreference);
    };
  }, []);

  function toggleMotion() {
    if (reducedMotion) return;
    const next = !paused;
    pausedRef.current = next;
    setPaused(next);
    document.documentElement.dataset.agentsPaused = String(next);
    try {
      window.localStorage.setItem(preferenceKey, String(next));
    } catch {
      // The preference remains active until the page is closed.
    }
  }

  const isPaused = paused || reducedMotion;
  return (
    <button
      className="agent-motion-toggle"
      type="button"
      aria-label={reducedMotion ? "Motion reduced by your device's settings" : isPaused ? "Play agents" : "Pause agents"}
      aria-disabled={reducedMotion}
      title={reducedMotion ? "Agent animations are paused by your device's reduced motion setting" : isPaused ? "Play agent animations" : "Pause agent animations"}
      onClick={toggleMotion}
    >
      {isPaused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
      <span>{reducedMotion ? "Motion reduced" : isPaused ? "Play agents" : "Pause agents"}</span>
    </button>
  );
}

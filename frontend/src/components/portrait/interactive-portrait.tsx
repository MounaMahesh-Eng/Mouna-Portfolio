"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";
const hologramWebp = "/images/mouna-hologram.webp?v=portrait-turnaround-18-100";
const hologramGif = "/images/mouna-hologram.gif?v=portrait-turnaround-18-100";

function subscribeToMotionPreference(callback: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function prefersReducedMotion() {
  return window.matchMedia(motionQuery).matches;
}

export function InteractivePortrait() {
  const reducedMotion = useSyncExternalStore(subscribeToMotionPreference, prefersReducedMotion, () => true);
  const [active, setActive] = useState(false);
  const [started, setStarted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const image = new window.Image();
    image.decoding = "async";
    image.src = hologramWebp;
  }, [reducedMotion]);

  useEffect(() => {
    if (active || !started) return;
    const timer = window.setTimeout(() => {
      setStarted(false);
      setLoaded(false);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [active, started]);

  function play() {
    if (reducedMotion || failed) return;
    setStarted(true);
    setActive(true);
  }

  function toggle() {
    if (reducedMotion || failed) return;
    setStarted(true);
    setActive((current) => !current);
  }

  const playing = active && !reducedMotion && !failed;

  return <>
    <button
      className="portrait-control"
      type="button"
      aria-label="Show rotating portrait animation"
      aria-pressed={playing}
      disabled={reducedMotion || failed}
      data-active={playing && loaded ? "true" : "false"}
      onPointerEnter={(event) => { if (event.pointerType === "mouse" || event.pointerType === "pen") play(); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse" || event.pointerType === "pen") setActive(false); }}
      onPointerCancel={() => setActive(false)}
      onClick={toggle}
    >
      <span className="portrait-stage">
        <Image className="portrait-person" src="/images/mouna-profile.png" alt="Portrait of Mouna Mahesh" width={650} height={650} sizes="(max-width: 760px) 80vw, 43vw" priority />
        {started && !reducedMotion && !failed && <picture className="portrait-hologram">
          <source srcSet={hologramWebp} type="image/webp" />
          <Image
            className="portrait-hologram-image"
            src={hologramGif}
            alt=""
            width={307}
            height={275}
            unoptimized
            onLoad={() => setLoaded(true)}
            onError={() => { setActive(false); setFailed(true); }}
          />
        </picture>}
      </span>
    </button>
  </>;
}

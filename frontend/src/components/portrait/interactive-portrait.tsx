"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { PointerEvent } from "react";

export function InteractivePortrait() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rotatorRef = useRef<HTMLSpanElement>(null);
  const spinRef = useRef<Animation | null>(null);

  function resetTilt() {
    buttonRef.current?.style.removeProperty("--portrait-x");
    buttonRef.current?.style.removeProperty("--portrait-y");
    buttonRef.current?.style.removeProperty("--shine-x");
    buttonRef.current?.style.removeProperty("--shine-y");
  }

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function handleMotionChange() {
      if (motion.matches) {
        spinRef.current?.cancel();
        resetTilt();
      }
    }
    motion.addEventListener("change", handleMotionChange);
    return () => {
      motion.removeEventListener("change", handleMotionChange);
      spinRef.current?.cancel();
    };
  }, []);

  function tilt(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
    event.currentTarget.style.setProperty("--portrait-x", `${((0.5 - y) * 14).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--portrait-y", `${((x - 0.5) * 14).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--shine-x", `${(x * 100).toFixed(0)}%`);
    event.currentTarget.style.setProperty("--shine-y", `${(y * 100).toFixed(0)}%`);
  }

  function spin() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !rotatorRef.current) return;
    spinRef.current?.cancel();
    spinRef.current = rotatorRef.current.animate(
      [{ transform: "rotateY(0deg)" }, { transform: "rotateY(360deg)" }],
      { duration: 1200, easing: "cubic-bezier(.22,.65,.25,1)" },
    );
  }

  return <><button ref={buttonRef} className="portrait-control" type="button" aria-label="Spin portrait of Mouna Mahesh" onPointerMove={tilt} onPointerLeave={resetTilt} onPointerCancel={resetTilt} onClick={spin}>
    <span className="portrait-stage"><span className="portrait-tilt"><span ref={rotatorRef} className="portrait-rotator"><Image className="portrait-person" src="/images/mouna-profile.png" alt="Portrait of Mouna Mahesh" width={650} height={650} sizes="(max-width: 760px) 80vw, 43vw" priority /></span></span></span>
  </button>
    <span className="portrait-hint" aria-hidden="true"><span className="portrait-hint-pointer">MOVE TO TILT · CLICK TO SPIN</span><span className="portrait-hint-touch">TAP TO SPIN</span></span>
  </>;
}

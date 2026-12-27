"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const NeuralScene = dynamic(() => import("./neural-scene"), { ssr: false });

export function NeuralExperience() {
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!preference.matches && window.innerWidth > 760);
    update();
    preference.addEventListener("change", update);
    window.addEventListener("resize", update);
    return () => {
      preference.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <div className="neural-canvas" aria-hidden="true">{motionAllowed ? <NeuralScene /> : null}</div>;
}

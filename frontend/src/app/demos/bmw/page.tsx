"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./demo.module.css";

const finishes = [
  { name: "Glacier silver", color: "#b2c4ce" },
  { name: "Midnight blue", color: "#426580" },
  { name: "Ember red", color: "#b85c4c" },
] as const;

export default function AutomotiveDemo() {
  const [selectedFinish, setSelectedFinish] = useState<(typeof finishes)[number]>(finishes[0]);

  return (
    <main className={styles.page}>
      <div className={styles.notice}>ILLUSTRATIVE DEMO · Inspired by automotive website design · Not affiliated with BMW</div>
      <header className={styles.header}>
        <Link href="/#projects" className={styles.back}>← Portfolio</Link>
        <a href="#top" className={styles.wordmark}>AURORA <span>DRIVE</span></a>
        <nav className={styles.navigation} aria-label="Demo navigation"><a href="#design">Design</a><a href="#experience">Experience</a></nav>
        <a className={styles.headerLink} href="#design">Explore the concept ↗</a>
      </header>
      <section className={styles.hero} id="top">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><span /> A STUDY IN MOTION / 01</p>
          <h1>Made for<br /><em>the journey.</em></h1>
          <p className={styles.intro}>A vision of modern driving, shaped by clean lines, thoughtful details, and the feeling of the open road.</p>
          <div className={styles.actions}><a className={styles.button} href="#design">Discover the concept <span>↗</span></a><a className={styles.textLink} href="#experience">The details ↓</a></div>
        </div>
        <div className={styles.carStage}>
          <div className={styles.orbit} aria-hidden="true" />
          <p className={styles.stageLabel}>DESIGN STUDY <span> / 01</span></p>
          <svg className={styles.car} viewBox="0 0 800 340" role="img" aria-label={`Illustration of a concept car in ${selectedFinish.name}`}>
            <defs><linearGradient id="body-shine" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".6"/><stop offset=".42" stopColor="#fff" stopOpacity=".02"/><stop offset="1" stopColor="#020916" stopOpacity=".55"/></linearGradient><linearGradient id="glass-shine" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#64808e"/><stop offset="1" stopColor="#111d29"/></linearGradient></defs>
            <ellipse cx="400" cy="285" rx="335" ry="22" fill="#01060b" opacity=".55"/>
            <path d="M67 218 C82 203 119 196 164 190 L236 133 C267 109 307 101 383 100 L487 104 C532 107 567 130 617 174 L709 192 C738 198 754 211 756 229 L750 249 L708 253 L89 253 L59 242 Z" fill={selectedFinish.color}/>
            <path d="M67 218 C82 203 119 196 164 190 L236 133 C267 109 307 101 383 100 L487 104 C532 107 567 130 617 174 L709 192 C738 198 754 211 756 229 L750 249 L708 253 L89 253 L59 242 Z" fill="url(#body-shine)"/>
            <path d="M192 187 L249 139 C275 119 307 115 367 115 L386 115 L384 184 Z M400 115 L482 118 C523 120 553 138 599 178 L402 184 Z" fill="url(#glass-shine)" stroke="#9fb4c0" strokeWidth="3"/>
            <path d="M388 113 L389 187 M604 184 L627 190 M123 209 L686 209 M408 193 L408 240" stroke="#344653" strokeOpacity=".62" strokeWidth="3" fill="none"/>
            <path d="M63 222 L110 218 L97 229 L60 232 M696 204 L745 213 L748 219 L696 215" stroke="#d9f6ff" strokeWidth="5" fill="none"/>
            <path d="M73 242 H729" stroke="#111d25" strokeWidth="8"/>
            {[190, 626].map((cx) => <g key={cx}><circle cx={cx} cy="245" r="54" fill="#111922"/><circle cx={cx} cy="245" r="37" fill="#8999a3"/><circle cx={cx} cy="245" r="28" fill="#283a48"/><circle cx={cx} cy="245" r="8" fill="#b8c5cd"/><path d={`M${cx} 216 V274 M${cx-29} 245 H${cx+29} M${cx-20} 225 L${cx+20} 265 M${cx+20} 225 L${cx-20} 265`} stroke="#aabac2" strokeWidth="3"/></g>)}
          </svg>
          <p className={styles.stageCaption}>An original illustration for this portfolio demo.</p>
        </div>
        <div className={styles.heroFooter}><span>CONCEPT 01 / 03</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>
      <section className={styles.design} id="design">
        <div><p className={styles.eyebrow}>01 / THE DESIGN</p><h2>Presence in<br /><em>every line.</em></h2></div>
        <div className={styles.designCopy}><p>From the sculpted silhouette to the understated finish, this concept explores how a simple visual language can make a lasting impression.</p><fieldset className={styles.finishes}><legend>CHOOSE A FINISH <span>— {selectedFinish.name}</span></legend><div>{finishes.map((finish) => <button key={finish.name} type="button" aria-label={finish.name} aria-pressed={selectedFinish.name === finish.name} onClick={() => setSelectedFinish(finish)} style={{ backgroundColor: finish.color }} />)}</div></fieldset><a className={styles.textLink} href="#top">See your finish ↑</a></div>
      </section>
      <section className={styles.experience} id="experience"><p className={styles.eyebrow}>02 / THE EXPERIENCE</p><div><h2>The road is<br /><em>the destination.</em></h2><p>A concept built around the joy of getting there. Explore a design that balances expressive character with everyday clarity.</p></div><p className={styles.disclaimer}>Fictional vehicle and specifications. Created as a portfolio design demonstration.</p></section>
      <footer className={styles.footer}><span>AURORA DRIVE / CONCEPT</span><Link href="/#projects">Back to Mouna’s portfolio ↗</Link></footer>
    </main>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Bookmark, Check, Sparkles } from "lucide-react";
import styles from "./stream.module.css";

type Genre = "All stories" | "Adventure" | "Drama" | "Documentary";
type Story = { title: string; genre: Exclude<Genre, "All stories">; year: string; length: string; description: string; art: string; number: string };

const stories: Story[] = [
  { title: "Beyond the Blue", genre: "Adventure", year: "2026", length: "1h 48m", description: "A curious cartographer follows a trail of forgotten islands and finds a new way home.", art: "blue", number: "01" },
  { title: "The Quiet City", genre: "Drama", year: "2025", length: "1h 36m", description: "Two strangers find connection in the small moments of a city that never stops moving.", art: "city", number: "02" },
  { title: "Wild Lines", genre: "Documentary", year: "2026", length: "4 episodes", description: "A visual journey through the patterns and unexpected beauty of the natural world.", art: "wild", number: "03" },
  { title: "After the Rain", genre: "Drama", year: "2024", length: "1h 52m", description: "An artist returns to her hometown and rediscovers the people and places that shaped her.", art: "rain", number: "04" },
  { title: "Orbit Eleven", genre: "Adventure", year: "2025", length: "6 episodes", description: "A small crew sets out on a mission to map the mysteries at the edge of the sky.", art: "orbit", number: "05" },
  { title: "The Makers", genre: "Documentary", year: "2024", length: "3 episodes", description: "Meet imaginative makers who turn everyday materials into extraordinary things.", art: "makers", number: "06" },
];
const genres: Genre[] = ["All stories", "Adventure", "Drama", "Documentary"];

export default function StreamingDemo() {
  const [genre, setGenre] = useState<Genre>("All stories");
  const [selected, setSelected] = useState<Story>(stories[0]);
  const [saved, setSaved] = useState<string[]>([]);
  const filtered = genre === "All stories" ? stories : stories.filter((story) => story.genre === genre);
  const isSaved = saved.includes(selected.title);

  function toggleSaved() {
    setSaved((current) => current.includes(selected.title) ? current.filter((title) => title !== selected.title) : [...current, selected.title]);
  }

  return (
    <main className={styles.page}>
      <div className={styles.notice}>A newly created illustrative demo · Fictional titles · Unaffiliated with Netflix</div>
      <header className={styles.header}>
        <Link href="/#projects" className={styles.back}><ArrowLeft size={16} /> Portfolio</Link>
        <a href="#discover" className={styles.brand}>FRAME<span>.</span></a>
        <a href="#discover" className={styles.browse}>Explore stories <ArrowUpRight size={15} /></a>
      </header>

      <section className={`${styles.feature} ${styles[selected.art]}`} aria-labelledby="feature-title">
        <div className={styles.featureArt} aria-hidden="true"><span /></div>
        <div className={styles.featureContent}>
          <p className={styles.overline}><Sparkles size={14} /> THE STORY SPOTLIGHT</p>
          <h1 id="feature-title" aria-live="polite">{selected.title}</h1>
          <p className={styles.meta}>{selected.year} <span>•</span> {selected.genre} <span>•</span> {selected.length}</p>
          <p className={styles.description}>{selected.description}</p>
          <div className={styles.actions}>
            <a className={styles.discover} href="#discover">Explore the collection <ArrowUpRight size={17} /></a>
            <button className={styles.save} type="button" onClick={toggleSaved} aria-pressed={isSaved}>{isSaved ? <Check size={17} /> : <Bookmark size={17} />} {isSaved ? "Saved to your list" : "Save to your list"}</button>
          </div>
          <p className={styles.demoNote}>Concept interface only. No video playback or account required. Saved titles last for this visit.</p>
        </div>
        <div className={styles.featureIndex} aria-hidden="true">{selected.number} <span>/ 06</span></div>
      </section>

      <section className={styles.collection} id="discover" aria-labelledby="collection-title">
        <div className={styles.sectionTop}><div><p className={styles.overline}>A LITTLE SOMETHING FOR EVERY MOOD</p><h2 id="collection-title">Find your next story<span>.</span></h2></div><p>Browse the collection and select a title to see its details.</p></div>
        <div className={styles.filters} aria-label="Filter by genre">{genres.map((item) => <button key={item} type="button" aria-pressed={genre === item} className={genre === item ? styles.active : ""} onClick={() => setGenre(item)}>{item}</button>)}</div>
        <div className={styles.grid}>{filtered.map((story) => <button className={styles.card} type="button" key={story.title} onClick={() => { setSelected(story); document.getElementById("feature-title")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" }); }} aria-label={`View details for ${story.title}`}>
          <span className={`${styles.poster} ${styles[story.art]}`}><span className={styles.posterNumber}>{story.number} / FRAME</span><span className={styles.posterTitle}>{story.title}</span><span className={styles.posterArrow}><ArrowUpRight size={18} /></span></span>
          <span className={styles.cardInfo}><strong>{story.title}</strong><span>{story.genre} · {story.year}</span></span>
        </button>)}</div>
      </section>
      <footer className={styles.footer}><strong>FRAME<span>.</span></strong><p>Independent portfolio demo · All stories are fictional</p><Link href="/#projects">Back to portfolio <ArrowUpRight size={15} /></Link></footer>
    </main>
  );
}

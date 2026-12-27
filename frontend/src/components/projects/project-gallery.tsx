"use client";

import { FormEvent, useState } from "react";
import { Search } from "lucide-react";
import Link from "next/link";
import { portfolio } from "@/data/portfolio";
import "./project-gallery.css";

const filters = ["All", "AI/ML", "Web Development", "Academic Projects"] as const;
type Filter = (typeof filters)[number];
type SearchResult = { project: { id: string }; explanation: string; score: number; method: "semantic" | "keyword" };
const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL;

export function ProjectGallery() {
  const [active, setActive] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[] | null>(null);
  const [searchMessage, setSearchMessage] = useState("");
  const [searching, setSearching] = useState(false);
  const filtered = portfolio.projects.filter((project) => active === "All" || (active === "AI/ML" ? project.id === "gesture-home-automation" : project.category === active));
  const shown = searchResults ? searchResults.map((result) => portfolio.projects.find((project) => project.id === result.project.id)).filter((project) => project !== undefined) : filtered;

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearching(true);
    setSearchMessage("");
    setSearchResults(null);
    try {
      if (!apiBase) throw new Error("Project search is unavailable because the API address is not configured.");
      const response = await fetch(`${apiBase}/search`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ query }) });
      const data = await response.json() as { results?: SearchResult[]; detail?: string };
      if (!response.ok) throw new Error(data.detail ?? "Project search is unavailable.");
      setSearchResults(data.results ?? []);
      setSearchMessage(data.results?.length ? "" : "No matching projects found.");
    } catch (error) {
      setSearchMessage(error instanceof Error ? error.message : "Project search is unavailable.");
    } finally { setSearching(false); }
  }

  return <div className="brochure-projects">
    <div className="filter-row" role="group" aria-label="Filter projects">
      {filters.map((filter) => <button type="button" key={filter} className={`filter-chip ${active === filter ? "selected" : ""}`} aria-pressed={active === filter} onClick={() => { setActive(filter); setSearchResults(null); setSearchMessage(""); }}>{filter}</button>)}
    </div>
    <form className="project-search" onSubmit={search}><label className="sr-only" htmlFor="project-search-query">Search projects in natural language</label><input id="project-search-query" value={query} onChange={(event) => { setQuery(event.target.value); setSearchResults(null); setSearchMessage(""); }} minLength={2} maxLength={500} placeholder="Try ‘projects related to accessibility’" required /><button type="submit" aria-label="Search projects" disabled={searching}><Search size={16} />{searching ? "Searching…" : "Search"}</button></form>
    {searchMessage && <p className="search-message" role="status">{searchMessage}</p>}
    {searchResults?.length ? <p className="search-message" role="status">{searchResults.length} matching project{searchResults.length === 1 ? "" : "s"}. Relevance uses {searchResults[0]?.method === "semantic" ? "vector similarity" : "keyword matches"}.</p> : null}
    <div className="project-grid">{shown.map((project) => <article className={`project-card ${project.number === "01" ? "feature" : ""}`} key={project.id}>
      <div className={`project-art ${project.art}`}><span>{project.number}</span>{project.art === "gesture" ? <div className="gesture-lines" aria-hidden="true">⌁<br />⌁<br />⌁</div> : project.art === "bmw" ? <strong>THE<br />ULTIMATE<br />DRIVING<br />MACHINE.</strong> : <strong aria-label="Netflix">N</strong>}</div>
      <div className="project-info"><p>{project.category.toUpperCase()}</p><h3>{project.shortTitle}</h3><span>{project.description}</span>{searchResults && <small className="relevance-note">{searchResults.find((result) => result.project.id === project.id)?.explanation}</small>}<div className="tags">{project.technologies.map((tag) => <small key={tag}>{tag}</small>)}</div><div className="project-links"><Link href={`/projects/${project.id}`}>View case study ↗</Link>{project.demo && <Link href={project.demo}>View illustrative demo ↗</Link>}</div>{project.demo && <small className="demo-disclosure">New example created for this portfolio; not the original project.</small>}</div>
    </article>)}</div>
  </div>;
}

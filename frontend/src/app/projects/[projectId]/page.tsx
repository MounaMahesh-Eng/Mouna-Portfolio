import Link from "next/link";
import { notFound } from "next/navigation";
import { portfolio } from "@/data/portfolio";
import "./case-study.css";

export function generateStaticParams() {
  return portfolio.projects.map((project) => ({ projectId: project.id }));
}

export default async function ProjectCaseStudy({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const project = portfolio.projects.find((item) => item.id === projectId);
  if (!project) notFound();

  return <main className="case-shell">
    <Link href="/#projects" className="case-back">← Back to projects</Link>
    <p className="eyebrow">PROJECT {project.number} / {project.category.toUpperCase()}</p>
    <h1 className="case-title">{project.shortTitle}<span>.</span></h1>
    <p className="case-intro">{project.description}</p>
    <div className={`case-art project-art ${project.art}`} aria-label={`Illustration for ${project.shortTitle}`} role="img"><span>{project.number}</span>{project.art === "gesture" ? <div className="gesture-lines" aria-hidden="true">⌁<br />⌁<br />⌁</div> : project.art === "bmw" ? <strong>THE<br />ULTIMATE<br />DRIVING<br />MACHINE.</strong> : <strong> N </strong>}</div>
    <div className="case-facts"><article><small>CATEGORY</small><span>{project.category}</span></article><article><small>TECHNOLOGIES</small><span>{project.technologies.join(", ")}</span></article></div>
    <section className="case-section"><p className="eyebrow">01 / OVERVIEW</p><p>{project.description}</p></section>
    <section className="case-section"><p className="eyebrow">02 / PROBLEM & OBJECTIVE</p><h2>{project.problem}</h2><p>{project.objective}</p></section>
    <section className="case-section"><p className="eyebrow">03 / APPROACH</p><p>{project.approach}</p><div className="concept-flow" aria-label="Conceptual project flow"><span>INTERACTION</span><i aria-hidden="true">→</i><span>{project.id === "gesture-home-automation" ? "HAND GESTURE" : "FRONTEND PAGE"}</span><i aria-hidden="true">→</i><span>{project.id === "gesture-home-automation" ? "HOUSEHOLD APPLIANCE" : "WEBSITE INTERFACE"}</span></div><small className="flow-caption">Conceptual view from the supplied project description; detailed architecture was not provided.</small></section>
    {project.learnings && <section className="case-section"><p className="eyebrow">04 / LEARNINGS</p><p>{project.learnings}</p></section>}
    {project.demo && <section className="case-section"><p className="eyebrow">ILLUSTRATIVE DEMO</p><p>Explore a new example created for this portfolio. It illustrates the project idea and is not the original project.</p><Link href={project.demo} className="button primary">Open illustrative demo ↗</Link></section>}
    <Link href="/#projects" className="button secondary">Return to projects</Link>
  </main>;
}

import { ArrowDownRight, ArrowUpRight, Bot, BrainCircuit, Camera, ScanFace } from "lucide-react";
import Image from "next/image";
import { InteractivePortrait } from "@/components/portrait/interactive-portrait";
import { SiteNavigation } from "@/components/layout/site-navigation";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ContactForm } from "@/components/contact/contact-form";
import { ImageClassificationPanel, SentimentPanel } from "@/components/ai-lab/inference-panels";
import { SectionAgentTroupe } from "@/components/section-agents/section-agent-troupe";
import { AgentVisibility } from "@/components/section-agents/agent-visibility";
import { portfolio } from "@/data/portfolio";

export default function HomePage() {
  return <main className="shell">
    <AgentVisibility />
    <SiteNavigation />
    <section className="hero" id="home">
      <div className="editorial-hero">
        <div className="editorial-watermark" aria-hidden="true">MOUNA</div>
        <div className="editorial-intro"><p className="editorial-kicker">MCA STUDENT · BANGALORE <span>✳</span></p><p>Turning ideas into intelligent digital experiences.</p><div className="editorial-resume"><a href={portfolio.resume} target="_blank" rel="noopener noreferrer">Preview résumé <ArrowUpRight size={15} aria-hidden="true" /></a><a href={portfolio.resume} download>Download résumé <ArrowDownRight size={15} aria-hidden="true" /></a></div></div>
        <div className="editorial-portrait"><InteractivePortrait /></div>
        <a className="editorial-project" href="#projects"><span className="editorial-project-art" aria-hidden="true"><span>✳</span><b>01 / 03</b></span><span className="editorial-project-label"><strong>SELECTED WORK</strong><ArrowUpRight size={16} aria-hidden="true" /></span><span>Explore my projects</span></a>
        <div className="editorial-title"><p>ASPIRING SOFTWARE DEVELOPER <span>✳</span> AI/ML ENTHUSIAST</p><h1>MOUNA<br /><span>MAHESH.</span></h1></div>
        <a className="editorial-contact" href="#contact"><span><small>HAVE AN IDEA?</small><strong>Let’s connect.</strong><small>AVAILABLE FOR OPPORTUNITIES</small></span><span className="editorial-contact-arrow"><ArrowUpRight size={22} aria-hidden="true" /></span></a>
        <span className="editorial-plus plus-one" aria-hidden="true">+</span><span className="editorial-plus plus-two" aria-hidden="true">+</span><span className="editorial-plus plus-three" aria-hidden="true">+</span>
      </div>
    </section>

    <section className="content-section brochure-about" id="about">
      <div className="about-layout">
        <div className="about-copy"><p className="eyebrow">01 / ABOUT</p><h2>Curious by nature.<br /><span>Building with purpose.</span></h2><p className="section-copy">I’m Mouna, an MCA student at National College, Bangalore, and a BCA graduate from Maharani’s Science College for Women, Mysore. I enjoy turning ideas into digital experiences through programming, creative problem-solving, and emerging technologies.</p><p className="section-copy">My interests span software development, artificial intelligence, and machine learning. From recreating website interfaces to exploring gesture-based home automation for accessibility, my projects reflect my interest in learning through practical work. I’m looking for an entry-level opportunity to grow my skills and contribute to a collaborative software team.</p><p className="section-copy">Beyond technology, I enjoy singing and taking part in social activities. I speak Kannada and English.</p><p className="about-signature">LEARN <span>✳</span> CREATE <span>✳</span> EXPLORE</p></div>
      </div>
      <div className="facts">{portfolio.education.map((item) => <article key={item.short}><small>{item.status.toUpperCase()}</small><strong>{item.short}</strong><span>{item.institution}</span></article>)}<article><small>AREAS OF INTEREST</small><strong>AI + Software</strong><span>Learning through projects</span></article></div>
      <SectionAgentTroupe section="about" />
    </section>

    <section className="content-section education-section" id="education"><p className="eyebrow">02 / EDUCATION</p><h2>Learning is a <span>journey.</span></h2><div className="education-list">{portfolio.education.map((item, index) => <article className="education-item" key={item.short}><div className="education-marker">0{index + 1}</div><div><p>{item.status.toUpperCase()}</p><h3>{item.degree}</h3><span>{item.institution}</span></div><small>{item.year ?? "IN PROGRESS"}</small></article>)}<article className="education-item"><div className="education-marker">03</div><div><p>TRAINING & CERTIFICATION</p><h3>{portfolio.certification.title}</h3><span>{portfolio.certification.institution}</span></div><small>{portfolio.certification.period}</small></article></div></section>

    <section className="content-section brochure-skills" id="skills"><div className="section-scene-heading"><div className="skills-heading"><div><p className="eyebrow">03 / SKILLS</p><h2>Tools I work <span>with.</span></h2></div><p>A growing toolkit for turning ideas into useful digital experiences.</p></div></div><div className="skill-grid">{portfolio.skills.map((skill, index) => <article className="skill-card" key={skill.name}><small>{String(index + 1).padStart(2, "0")} — {skill.area.toUpperCase()}</small><strong>{skill.name}</strong><span aria-hidden="true">↗</span></article>)}</div><div className="skill-contexts">{portfolio.skillContexts.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div><p className="interest-line"><span>CURIOUS ABOUT</span> {portfolio.interests.join(" · ")}</p><SectionAgentTroupe section="skills" /></section>

    <section className="content-section" id="projects"><div className="section-scene-heading"><div><p className="eyebrow">04 / SELECTED WORK</p><h2>Ideas, made <span>tangible.</span></h2><p className="section-copy projects-intro">My projects range from frontend interface recreations to an academic exploration of accessible home automation. Select a project to see its purpose, approach, and known technologies.</p></div></div><ProjectGallery /><SectionAgentTroupe section="projects" /></section>

    <section className="content-section lab-section" id="ai-lab"><div className="section-scene-heading"><div><p className="eyebrow">05 / AI LAB</p><h2>Experiments in <span>intelligence.</span></h2><p className="section-copy">This space reflects my interest in AI and machine learning, including the gesture recognition explored in my home automation project. It is designed for hands-on demonstrations of text and image analysis; inference becomes available when a real model and its runtime are configured.</p></div></div><div className="lab-grid">
      <article><div className="lab-icon"><BrainCircuit /></div><p>TEXT · SENTIMENT</p><h3>Sentiment analysis</h3><span>Inference requires a genuine configured model. No sample prediction is shown.</span><small>MODEL NOT CONFIGURED</small><SentimentPanel /></article>
      <article><div className="lab-icon"><ScanFace /></div><p>VISION · GESTURE</p><h3>Hand gesture recognition</h3><span>Camera access and inference remain off until a real gesture model is configured.</span><small>DEMO NOT CONFIGURED</small></article>
      <article><div className="lab-icon"><Camera /></div><p>VISION · IMAGE</p><h3>Image classification</h3><span>Image uploads are validated, then inference requires a configured real model.</span><small>MODEL NOT CONFIGURED</small><ImageClassificationPanel /></article>
    </div><SectionAgentTroupe section="ai-lab" /></section>

    <section className="content-section research-section" id="research"><div className="section-scene-heading"><div><p className="eyebrow">06 / RESEARCH</p><h2>Questions worth <span>exploring.</span></h2><p className="section-copy">I’m interested in how AI, machine learning and accessible interaction can help people engage with technology. My gesture-based home automation project is one way I’ve explored this intersection.</p></div></div><div className="research-note"><Bot size={20} /><div><strong>Accessible interaction</strong><span>Exploring hand gestures as an alternative way to interact with household appliances.</span></div><small>AREA OF INTEREST</small></div><SectionAgentTroupe section="research" /></section>

    <section className="contact-section contact-redesign" id="contact">
      <div className="contact-hero">
        <div className="contact-hero-main">
        <div className="contact-hero-copy"><p className="contact-kicker">07 / CONTACT <span>✳</span> MOUNA MAHESH</p><h2>Let’s make<br /><span>something real.</span></h2><p className="contact-intro">Have an idea, a question, or an opportunity? I’d love to connect.</p><a className="contact-email" href={`mailto:${portfolio.email}`}>{portfolio.email} <ArrowUpRight size={17} aria-hidden="true" /></a><div className="contact-actions"><a className="contact-action-primary" href={`mailto:${portfolio.email}`}>EMAIL ME <ArrowUpRight size={16} aria-hidden="true" /></a><a className="contact-action-secondary" href="#contact-form">WRITE A MESSAGE <ArrowDownRight size={16} aria-hidden="true" /></a></div></div>
        <div className="contact-portrait" aria-hidden="true"><Image className="contact-portrait-image" src="/images/mouna-profile.png" alt="" width={1254} height={1254} sizes="(max-width: 760px) 90vw, 55vw" /></div>
        </div>
        <div className="contact-hero-bottom"><p className="contact-location">MCA STUDENT <span>✳</span> BANGALORE</p><div className="contact-social"><a href={portfolio.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} aria-hidden="true" /></a><a href={portfolio.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a></div></div>
      </div>
      <div className="contact-form-panel" id="contact-form"><div className="contact-form-copy"><p className="eyebrow">GET IN TOUCH</p><h3>Start a<br />conversation.</h3><p>For opportunities, questions, or collaboration, email is the best way to reach me.</p></div><ContactForm /></div>
    </section>
    <footer><a className="brand" href="#home">MOUNA<span>.AI</span></a><span>© 2026 Mouna Mahesh</span><a href="#home">Back to top ↑</a></footer>
  </main>;
}

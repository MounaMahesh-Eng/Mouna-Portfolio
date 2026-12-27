import { Fragment } from "react";
import { portfolio } from "@/data/portfolio";
import "./message-content.css";

// Link only destinations already published in the portfolio. Chat text can come
// from a remote service, so it must never supply an arbitrary link target.
const destinations = [
  { text: portfolio.email, href: `mailto:${portfolio.email}`, external: false },
  { text: portfolio.linkedin, href: portfolio.linkedin, external: true },
  { text: portfolio.github, href: portfolio.github, external: true },
  { text: portfolio.resume, href: portfolio.resume, external: false },
  ...portfolio.projects.flatMap((project) => [
    { text: project.title, href: `/projects/${project.id}`, external: false },
    { text: project.shortTitle, href: `/projects/${project.id}`, external: false },
    ...(project.demo ? [{ text: project.demo, href: project.demo, external: false }] : []),
  ]),
].sort((a, b) => b.text.length - a.text.length);

const escapePattern = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const destinationPattern = new RegExp(destinations.map(({ text }) => escapePattern(text)).join("|"), "gi");

export function MessageContent({ content }: { content: string }) {
  const parts = [];
  let lastIndex = 0;
  for (const match of content.matchAll(destinationPattern)) {
    const start = match.index;
    const end = start + match[0].length;
    const before = content[start - 1] ?? "";
    const after = content[end] ?? "";
    // Do not turn part of an address or a longer URL/word into a misleading link.
    if (/[\w@/]/.test(before) || /[\w@/:%?&#=-]/.test(after) || (after === "." && /[\w-]/.test(content[end + 1] ?? ""))) continue;
    const destination = destinations.find(({ text }) => text.toLowerCase() === match[0].toLowerCase());
    if (!destination) continue;
    parts.push(<Fragment key={`text-${start}`}>{content.slice(lastIndex, start)}</Fragment>);
    parts.push(<a key={`link-${start}`} href={destination.href} {...(destination.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{match[0]}</a>);
    lastIndex = end;
  }
  parts.push(<Fragment key="remaining">{content.slice(lastIndex)}</Fragment>);
  return <>{parts}</>;
}

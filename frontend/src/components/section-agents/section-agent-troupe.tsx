"use client";

import { useEffect, useRef } from "react";
import { getAgentTargets } from "./agent-interactions";
import "./section-agent-troupe.css";

type Section = "about" | "skills" | "projects" | "ai-lab" | "research";
type Activity = "walk" | "meditate" | "exercise";
type Design = "scout" | "builder" | "zen" | "spark";

const symbols: Record<Section, string> = {
  about: "M22 23a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 6c1-5 11-5 12 0",
  skills: "m17 24 4-4m-4 4 4 4m6-8-4 8",
  projects: "M16 20h12v9H16z M16 23h12",
  "ai-lab": "M17 20l5 4 5-4m-10 7 5-3 5 3 M17 20v7m10-7v7",
  research: "M17 28l4-5 3 2 4-6",
};

// A small prop hints at what each section is about. These are illustrations,
// rather than interactive controls or actual autonomous agents.
const props: Record<Section, string> = {
  about: "M7 2.5 9 7 7 11.5 5 7z M7 6.3v1.4",
  skills: "M4 3.3a2.4 2.4 0 0 0 2.8 3L10.7 10l-1.4 1.4-3.7-3.9a2.4 2.4 0 0 1-3-2.8l1.6 1 1.1-1.1z",
  projects: "M3 3.5h8v7H3z M3 5.7h8 M4.5 4.6h.1",
  "ai-lab": "M4 4 10 7 4 10 M4 4v6 M4 4h.1 M10 7h.1 M4 10h.1",
  research: "M8.6 6a2.6 2.6 0 1 1-5.2 0 2.6 2.6 0 0 1 5.2 0Zm-.7 1.9L11 11",
};

function Robot({ activity, design, section }: { activity: Activity; design: Design; section: Section }) {
  return (
    <svg className={`agent-troupe__robot agent-troupe__robot--${activity} agent-troupe__robot--${design}`} viewBox="0 0 60 64" focusable="false">
      <ellipse className="agent-troupe__shadow" cx="22" cy="61" rx="17" ry="2.5" />
      {activity === "meditate" ? (
        <path className="agent-troupe__limb" d="M16 50q-9 3-8 7h28q1-4-8-7" />
      ) : (
        <g className={activity === "walk" ? "agent-troupe__moving-limbs" : undefined}>
          <path className="agent-troupe__limb agent-troupe__leg agent-troupe__leg--left" d="M17 48v9l-4 2" />
          <path className="agent-troupe__limb agent-troupe__leg agent-troupe__leg--right" d="M27 48v9l4 2" />
        </g>
      )}
      {activity === "walk" && <g className="agent-troupe__resting-limbs"><path className="agent-troupe__limb" d="M17 48v9l-4 2 M27 48v9l4 2" /></g>}
      <g className={activity === "walk" ? "agent-troupe__moving-limbs" : undefined}>
        <path className="agent-troupe__limb agent-troupe__arm agent-troupe__arm--left" d={activity === "meditate" ? "M13 37l-6 9 6 2" : "M13 37l-6 9 3 3"} />
        <path className="agent-troupe__limb agent-troupe__arm agent-troupe__arm--right" d={activity === "meditate" ? "M31 37l6 9-6 2" : "M31 37l6 9-3 3"} />
      </g>
      {activity === "walk" && <g className="agent-troupe__resting-limbs"><path className="agent-troupe__limb" d="M13 37l-6 9 3 3 M31 37l6 9-3 3" /></g>}
      <path className="agent-troupe__shell" d={design === "builder" ? "M13 34q9-3 18 0l-2 14q-7 3-14 0z" : "M14 34q8-4 16 0l-1 14q-7 4-14 0z"} />
      {design === "spark" ? (
        <>
          <path className="agent-troupe__antenna" d="M16 9l-3-5m15 5 3-5" />
          <circle className="agent-troupe__accent" cx="13" cy="3" r="2" />
          <circle className="agent-troupe__accent" cx="31" cy="3" r="2" />
        </>
      ) : (
        <>
          <path className="agent-troupe__antenna" d="M22 8V4" />
          {design === "zen" ? <path className="agent-troupe__accent" d="M22 0l3 3-3 3-3-3z" /> : <circle className="agent-troupe__accent" cx="22" cy="3" r="2" />}
        </>
      )}
      <rect className="agent-troupe__shell" x={design === "builder" ? 7 : 9} y="8" width={design === "builder" ? 30 : 26} height="22" rx={design === "zen" ? 11 : design === "builder" ? 4 : 8} />
      <rect className="agent-troupe__face" x="12" y="12" width="20" height="13" rx={design === "builder" ? 3 : 5} />
      {design === "zen" ? (
        <path className="agent-troupe__expression" d="M16 18q2 2 4 0m4 0q2 2 4 0" />
      ) : (
        <><circle className="agent-troupe__accent" cx="18" cy="18" r="1.5" /><circle className="agent-troupe__accent" cx="26" cy="18" r="1.5" /></>
      )}
      {design === "builder" && <path className="agent-troupe__detail" d="M12 8V6h20v2M8 18H6m32 0h-2" />}
      {design === "spark" && <path className="agent-troupe__detail" d="M11 38l-4-2m26 2 4-2" />}
      <path className="agent-troupe__symbol" d={symbols[section]} transform="translate(7 19) scale(.68)" />
      <g className="agent-troupe__prop" transform="translate(43 29)">
        <circle className="agent-troupe__prop-background" cx="7" cy="7" r="7" />
        <path className="agent-troupe__prop-icon" d={props[section]} />
      </g>
    </svg>
  );
}

type Point = { x: number; y: number };
type Target = { element: HTMLElement; x: number; y: number };
type Traveller = {
  node: HTMLElement;
  position: Point;
  cell: number;
  path: number[];
  wait: number;
  target: HTMLElement | null;
  visiting: boolean;
  speed: number;
};

/** Measure text lines separately so the agents can use open space between cards. */
function obstaclesFor(section: HTMLElement, origin: DOMRect): DOMRect[] {
  const obstacles: DOMRect[] = [];
  const walker = document.createTreeWalker(section, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    const parent = node.parentElement;
    if (node.textContent?.trim() && parent && !parent.closest(".agent-troupe, script, style, svg")) {
      const range = document.createRange();
      range.selectNodeContents(node);
      obstacles.push(...Array.from(range.getClientRects()));
      range.detach();
    }
    node = walker.nextNode();
  }
  section.querySelectorAll<HTMLElement>("a, button, input, textarea, select, [role='button'], [contenteditable='true']").forEach((element) => {
    if (!element.closest(".agent-troupe")) obstacles.push(element.getBoundingClientRect());
  });
  return obstacles.filter((rect) => rect.width > 0 && rect.height > 0 && rect.right > origin.left && rect.left < origin.right && rect.bottom > origin.top && rect.top < origin.bottom);
}

/** Decorative agents use a safe, measured grid; they never receive pointer events. */
export function SectionAgentTroupe({ section }: { section: Section }) {
  const troupeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const troupe = troupeRef.current;
    const container = troupe?.closest<HTMLElement>("section");
    if (!troupe || !container) return;

    const nodes = Array.from(troupe.querySelectorAll<HTMLElement>(".agent-troupe__traveller"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const visitors = new Map<HTMLElement, number>();
    let frame = 0;
    let disposed = false;
    let lastTime = 0;
    let travellers: Traveller[] = [];
    let cells: Point[] = [];
    let allowed: boolean[] = [];
    let targets: Target[] = [];
    let columns = 0;
    let rows = 0;
    let robotWidth = 60;
    let robotHeight = 64;
    const step = 32;

    function leaveTarget(traveller: Traveller) {
      if (!traveller.target) return;
      if (!traveller.visiting) { traveller.target = null; return; }
      const target = traveller.target;
      const count = (visitors.get(target) ?? 1) - 1;
      if (count <= 0) {
        visitors.delete(target);
        delete target.dataset.agentVisiting;
      } else visitors.set(target, count);
      traveller.target = null;
      traveller.visiting = false;
    }

    function render(traveller: Traveller) {
      traveller.node.style.transform = `translate3d(${traveller.position.x}px, ${traveller.position.y}px, 0)`;
    }

    // Breadth-first search finds a route around the measured lines and controls.
    function reachable(start: number) {
      const previous = new Int32Array(cells.length).fill(-1);
      const queue = [start];
      previous[start] = start;
      for (let cursor = 0; cursor < queue.length; cursor++) {
        const current = queue[cursor];
        const col = current % columns;
        const row = Math.floor(current / columns);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
          const x = col + dx;
          const y = row + dy;
          if (x < 0 || y < 0 || x >= columns || y >= rows) continue;
          const next = y * columns + x;
          if (!allowed[next] || previous[next] !== -1) continue;
          // Don't cut a diagonal across the corner of an obstacle.
          if (dx && dy && (!allowed[row * columns + x] || !allowed[y * columns + col])) continue;
          previous[next] = current;
          queue.push(next);
        }
      }
      return { previous, queue };
    }

    function chooseRoute(traveller: Traveller) {
      leaveTarget(traveller);
      const { previous, queue } = reachable(traveller.cell);
      if (queue.length < 2) {
        traveller.wait = 3 + Math.random() * 2;
        traveller.node.dataset.walking = "false";
        return;
      }
      const target = targets.length && Math.random() < .8 ? targets[Math.floor(Math.random() * targets.length)] : null;
      let destination = queue[Math.floor(Math.random() * queue.length)];
      if (target) {
        let best = Infinity;
        for (const cell of queue) {
          const point = cells[cell];
          const distance = Math.hypot(point.x + robotWidth / 2 - target.x, point.y + robotHeight / 2 - target.y);
          if (distance < best) { best = distance; destination = cell; }
        }
        if (best <= 90) traveller.target = target.element;
      }
      const path: number[] = [];
      for (let current = destination; current !== traveller.cell; current = previous[current]) path.push(current);
      traveller.path = path.reverse();
      traveller.node.dataset.walking = String(traveller.path.length > 0);
      if (!traveller.path.length) arrive(traveller);
    }

    function arrive(traveller: Traveller) {
      traveller.node.dataset.walking = "false";
      traveller.wait = 1.5 + Math.random() * 2;
      if (traveller.target) {
        traveller.visiting = true;
        visitors.set(traveller.target, (visitors.get(traveller.target) ?? 0) + 1);
        traveller.target.dataset.agentVisiting = "true";
      }
    }

    function rebuild() {
      for (const traveller of travellers) leaveTarget(traveller);
      const rect = container!.getBoundingClientRect();
      robotWidth = window.matchMedia("(max-width: 600px)").matches ? 47 : 60;
      robotHeight = window.matchMedia("(max-width: 600px)").matches ? 50 : 64;
      columns = Math.max(0, Math.floor((rect.width - robotWidth - 12) / step) + 1);
      rows = Math.max(0, Math.floor((rect.height - robotHeight - 12) / step) + 1);
      cells = [];
      allowed = [];
      const obstacles = obstaclesFor(container!, rect);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < columns; x++) {
          const point = { x: 6 + x * step, y: 6 + y * step };
          cells.push(point);
          const left = rect.left + point.x - 5;
          const top = rect.top + point.y - 5;
          const right = left + robotWidth + 10;
          const bottom = top + robotHeight + 10;
          allowed.push(!obstacles.some((obstacle) => left < obstacle.right && right > obstacle.left && top < obstacle.bottom && bottom > obstacle.top));
        }
      }
      targets = getAgentTargets(container!);
      const available = cells.map((_, index) => index).filter((index) => allowed[index]);
      travellers = [];
      for (const [index, node] of nodes.entries()) {
        const visible = index < (robotWidth === 47 ? 2 : 4);
        if (!available.length || !visible) { node.style.visibility = "hidden"; continue; }
        const cell = available[Math.floor((index + .5) * available.length / nodes.length) % available.length];
        const traveller: Traveller = { node, position: { ...cells[cell] }, cell, path: [], wait: .6 + index * .6, target: null, visiting: false, speed: 78 + index * 8 };
        node.style.visibility = "visible";
        node.dataset.walking = "false";
        render(traveller);
        travellers.push(traveller);
      }
    }

    function tick(time: number) {
      frame = 0;
      if (!active()) { lastTime = 0; return; }
      const delta = lastTime ? Math.min((time - lastTime) / 1000, .05) : 0;
      lastTime = time;
      for (const traveller of travellers) {
        if (traveller.wait > 0) {
          traveller.wait -= delta;
          if (traveller.wait <= 0) chooseRoute(traveller);
          continue;
        }
        const next = traveller.path[0];
        if (next === undefined) { chooseRoute(traveller); continue; }
        const point = cells[next];
        const dx = point.x - traveller.position.x;
        const dy = point.y - traveller.position.y;
        const distance = Math.hypot(dx, dy);
        const amount = traveller.speed * delta;
        if (distance <= amount) {
          traveller.position = { ...point };
          traveller.cell = next;
          traveller.path.shift();
          if (!traveller.path.length) arrive(traveller);
        } else if (distance > 0) {
          traveller.position.x += dx / distance * amount;
          traveller.position.y += dy / distance * amount;
        }
        render(traveller);
      }
      frame = requestAnimationFrame(tick);
    }

    function active() {
      return !reduced.matches && !document.hidden && document.documentElement.dataset.agentsPaused !== "true" && troupe!.dataset.inView === "true";
    }
    function sync() {
      if (active() && !frame) { lastTime = 0; frame = requestAnimationFrame(tick); }
      if (!active() && frame) { cancelAnimationFrame(frame); frame = 0; lastTime = 0; }
    }

    rebuild();
    // Fonts can change line wrapping without changing the overall section size.
    void document.fonts?.ready.then(() => { if (!disposed) rebuild(); });
    const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(rebuild);
    resizeObserver?.observe(container);
    window.addEventListener("resize", rebuild);
    const mutations = new MutationObserver(sync);
    mutations.observe(troupe, { attributes: true, attributeFilter: ["data-in-view"] });
    mutations.observe(document.documentElement, { attributes: true, attributeFilter: ["data-agents-paused"] });
    const contentChanges = new MutationObserver(rebuild);
    contentChanges.observe(container, { childList: true, subtree: true, characterData: true });
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", rebuild);
      mutations.disconnect();
      contentChanges.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      for (const traveller of travellers) leaveTarget(traveller);
    };
  }, []);

  return (
    <div ref={troupeRef} className={`agent-troupe agent-troupe--${section}`} aria-hidden="true">
      <div className="agent-troupe__traveller agent-troupe__traveller--one"><Robot activity="walk" design="scout" section={section} /></div>
      <div className="agent-troupe__traveller agent-troupe__traveller--two"><Robot activity="walk" design="builder" section={section} /></div>
      <div className="agent-troupe__traveller agent-troupe__traveller--three"><Robot activity="meditate" design="zen" section={section} /></div>
      <div className="agent-troupe__traveller agent-troupe__traveller--four"><Robot activity="exercise" design="spark" section={section} /></div>
    </div>
  );
}

/** Real pieces of section content that the decorative characters can visit. */
const targetSelectors: Record<string, string> = {
  about: ".facts > article",
  skills: ".skill-card",
  projects: ".project-card",
  "ai-lab": ".lab-grid > article",
  research: ".research-note",
};

export type AgentTarget = {
  element: HTMLElement;
  /** Desired centre of the character, relative to the section's top-left. */
  x: number;
  y: number;
};

/**
 * Find places beside the current cards rather than assuming a fixed page layout.
 * The motion controller is responsible for choosing a safe, reachable place
 * near these suggestions; the card itself is never an animation target.
 * Calling this again also picks up changes to filtered project cards.
 */
export function getAgentTargets(section: HTMLElement): AgentTarget[] {
  const selector = targetSelectors[section.id];
  if (!selector) return [];

  const bounds = section.getBoundingClientRect();
  const compact = window.matchMedia("(max-width: 600px)").matches;
  const halfWidth = compact ? 24 : 30;
  const halfHeight = compact ? 25 : 32;
  const gap = 12;
  const targets: AgentTarget[] = [];

  for (const element of section.querySelectorAll<HTMLElement>(selector)) {
    const rect = element.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;

    const left = rect.left - bounds.left;
    const right = rect.right - bounds.left;
    const top = rect.top - bounds.top;
    const bottom = rect.bottom - bounds.top;
    const centerX = (left + right) / 2;
    const centerY = (top + bottom) / 2;

    const points = [
      { x: left - halfWidth - gap, y: centerY },
      { x: right + halfWidth + gap, y: centerY },
      { x: centerX, y: top - halfHeight - gap },
      { x: centerX, y: bottom + halfHeight + gap },
    ];

    for (const { x, y } of points) {
      if (
        x >= halfWidth && x <= bounds.width - halfWidth &&
        y >= halfHeight && y <= bounds.height - halfHeight
      ) {
        targets.push({ element, x, y });
      }
    }
  }

  return targets;
}

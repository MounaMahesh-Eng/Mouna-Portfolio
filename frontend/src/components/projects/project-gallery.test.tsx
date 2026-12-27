import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => <a href={href} {...props}>{children}</a>,
}));

import { ProjectGallery } from "./project-gallery";

describe("ProjectGallery", () => {
  it("shows all projects by default", () => {
    render(<ProjectGallery />);
    expect(screen.getByText("BMW website clone")).toBeInTheDocument();
    expect(screen.getByText("Netflix website clone")).toBeInTheDocument();
    expect(screen.getByText("Gesture-based smart home")).toBeInTheDocument();
  });

  it("filters to accessibility project and exposes the selected state", () => {
    render(<ProjectGallery />);
    const filter = screen.getByRole("button", { name: "AI/ML" });
    fireEvent.click(filter);
    expect(filter).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Gesture-based smart home")).toBeInTheDocument();
    expect(screen.queryByText("BMW website clone")).not.toBeInTheDocument();
  });
});

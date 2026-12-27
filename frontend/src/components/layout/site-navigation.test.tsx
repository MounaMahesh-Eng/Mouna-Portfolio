import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SiteNavigation } from "./site-navigation";

describe("SiteNavigation", () => {
  it("opens and closes its mobile menu accessibly", () => {
    vi.stubGlobal("IntersectionObserver", class {
      observe() {}
      disconnect() {}
    });
    render(<SiteNavigation />);
    const menu = screen.getByRole("button", { name: "Open navigation menu" });
    fireEvent.click(menu);
    expect(screen.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("link", { name: "Projects" }));
    expect(screen.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute("aria-expanded", "false");
  });
});

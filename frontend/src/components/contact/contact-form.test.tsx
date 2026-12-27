import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "./contact-form";

describe("ContactForm", () => {
  beforeEach(() => vi.stubGlobal("fetch", vi.fn()));

  it("shows the backend unavailable state instead of a false success", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      json: async () => ({ detail: "Contact delivery is not configured yet" }),
    } as Response);
    render(<ContactForm />);
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Visitor" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "visitor@example.com" } });
    fireEvent.change(screen.getByLabelText("Subject"), { target: { value: "Hello" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "A long enough message." } });
    fireEvent.click(screen.getByRole("button", { name: "Send message ↗" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Contact delivery is not configured yet"));
    expect(screen.getByRole("status")).toHaveClass("error");
  });
});

import { describe, expect, it, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { ContactForm } from "@/components/contact/ContactForm";
import { ArchitectureDiagram } from "@/components/diagrams/ArchitectureDiagram";
import { projects } from "@/data/projects";

beforeEach(() => {
  document.documentElement.dataset.theme = "dark";
  localStorage.clear();
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi
      .fn()
      .mockImplementation(() => ({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
  });
});

describe("ThemeToggle", () => {
  it("switches theme and persists the choice", async () => {
    render(<ThemeToggle />);
    const btn = screen.getByRole("button", { name: /switch to light theme/i });
    await userEvent.click(btn);
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem("theme")).toBe("light");
    expect(
      await screen.findByRole("button", { name: /switch to dark theme/i }),
    ).toBeInTheDocument();
  });
});

describe("ContactForm", () => {
  it("shows accessible errors and focuses the first invalid field", async () => {
    render(<ContactForm />);
    await userEvent.click(screen.getByRole("button", { name: /send message/i }));
    const name = screen.getByLabelText(/^name/i);
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name).toHaveFocus();
    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^email/i)).toHaveAccessibleDescription(/valid email/i);
  });
});

describe("ArchitectureDiagram", () => {
  it("renders a text alternative listing every component", () => {
    const spec = projects[0]!.diagram;
    render(<ArchitectureDiagram spec={spec} />);
    const list = screen.getByRole("list", { name: /components/i });
    expect(list.querySelectorAll("li")).toHaveLength(spec.nodes.length);
  });

  it("reveals a node's role on keyboard selection", async () => {
    const spec = projects[1]!.diagram;
    render(<ArchitectureDiagram spec={spec} />);
    const node = screen.getAllByRole("button")[0]!;
    node.focus();
    await userEvent.keyboard("{Enter}");
    expect(node).toHaveAttribute("aria-pressed", "true");
    // Once in the live panel, once in the text alternative.
    expect(screen.getAllByText(spec.nodes[0]!.description, { exact: false })).toHaveLength(2);
  });
});

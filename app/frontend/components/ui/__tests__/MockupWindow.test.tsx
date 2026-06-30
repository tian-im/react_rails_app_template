import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import MockupWindow from "../MockupWindow";

afterEach(() => {
  cleanup();
});

describe("MockupWindow", () => {
  it("renders a div with mockup-window class", () => {
    render(<MockupWindow data-testid="el">content</MockupWindow>);
    const el = screen.getByTestId("el");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("mockup-window");
  });

  it("renders children", () => {
    render(
      <MockupWindow>
        <span data-testid="child">hello</span>
      </MockupWindow>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("merges custom className", () => {
    render(
      <MockupWindow data-testid="el" className="bg-base-100 border">
        content
      </MockupWindow>,
    );
    expect(screen.getByTestId("el").className).toContain("mockup-window");
    expect(screen.getByTestId("el").className).toContain("bg-base-100");
  });
});

import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import MockupBrowser from "../MockupBrowser";

afterEach(() => {
  cleanup();
});

describe("MockupBrowser", () => {
  it("renders a div with mockup-browser class", () => {
    render(<MockupBrowser data-testid="el">content</MockupBrowser>);
    const el = screen.getByTestId("el");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("mockup-browser");
  });

  it("renders Toolbar with mockup-browser-toolbar class", () => {
    render(
      <MockupBrowser>
        <MockupBrowser.Toolbar data-testid="toolbar">
          toolbar
        </MockupBrowser.Toolbar>
      </MockupBrowser>,
    );
    const el = screen.getByTestId("toolbar");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("mockup-browser-toolbar");
  });

  it("merges custom className", () => {
    render(
      <MockupBrowser data-testid="el" className="border">
        content
      </MockupBrowser>,
    );
    expect(screen.getByTestId("el").className).toContain("mockup-browser");
    expect(screen.getByTestId("el").className).toContain("border");
  });
});

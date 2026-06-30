import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import ThemeController from "../ThemeController";

afterEach(() => {
  cleanup();
});

describe("ThemeController", () => {
  it("renders an input with theme-controller class", () => {
    render(<ThemeController data-testid="tc" />);
    const el = screen.getByTestId("tc");
    expect(el.tagName).toBe("INPUT");
    expect(el.className).toContain("theme-controller");
  });

  it("defaults to checkbox type", () => {
    render(<ThemeController data-testid="tc" />);
    expect(screen.getByTestId("tc").getAttribute("type")).toBe("checkbox");
  });

  it("supports radio type", () => {
    render(<ThemeController data-testid="tc" type="radio" />);
    expect(screen.getByTestId("tc").getAttribute("type")).toBe("radio");
  });

  it("merges custom className", () => {
    render(<ThemeController data-testid="tc" className="toggle" />);
    expect(screen.getByTestId("tc").className).toContain("toggle");
    expect(screen.getByTestId("tc").className).toContain("theme-controller");
  });

  it("passes value prop", () => {
    render(<ThemeController data-testid="tc" value="synthwave" />);
    expect(screen.getByTestId("tc").getAttribute("value")).toBe("synthwave");
  });
});

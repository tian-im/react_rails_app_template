import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Stack from "../Stack";

afterEach(() => {
  cleanup();
});

describe("Stack", () => {
  it("renders as a <div> with stack class", () => {
    render(<Stack data-testid="stack" />);
    const el = screen.getByTestId("stack");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("stack");
  });

  it("defaults to bottom alignment (no modifier class)", () => {
    render(<Stack data-testid="stack" />);
    expect(screen.getByTestId("stack").className).not.toContain("stack-top");
    expect(screen.getByTestId("stack").className).not.toContain("stack-bottom");
    expect(screen.getByTestId("stack").className).not.toContain("stack-start");
    expect(screen.getByTestId("stack").className).not.toContain("stack-end");
  });

  it("applies top alignment", () => {
    render(<Stack align="top" data-testid="stack" />);
    expect(screen.getByTestId("stack").className).toContain("stack-top");
  });

  it("applies start alignment", () => {
    render(<Stack align="start" data-testid="stack" />);
    expect(screen.getByTestId("stack").className).toContain("stack-start");
  });

  it("applies end alignment", () => {
    render(<Stack align="end" data-testid="stack" />);
    expect(screen.getByTestId("stack").className).toContain("stack-end");
  });

  it("renders children", () => {
    render(
      <Stack>
        <span data-testid="child">item</span>
      </Stack>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("merges custom className", () => {
    render(<Stack className="w-32 h-20" data-testid="styled" />);
    expect(screen.getByTestId("styled").className).toContain("w-32");
    expect(screen.getByTestId("styled").className).toContain("h-20");
  });

  it("forwards native div props", () => {
    render(<Stack data-testid="native" aria-label="Stack" />);
    expect(screen.getByTestId("native").getAttribute("aria-label")).toBe(
      "Stack",
    );
  });
});

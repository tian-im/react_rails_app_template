import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Kbd from "../Kbd";

afterEach(() => {
  cleanup();
});

describe("Kbd", () => {
  it("renders with default props", () => {
    render(<Kbd>K</Kbd>);
    const el = screen.getByText("K");
    expect(el).toBeDefined();
    expect(el.className).toContain("kbd");
  });

  it("renders as a <kbd> element", () => {
    render(<Kbd data-testid="kbd">K</Kbd>);
    expect(screen.getByTestId("kbd").tagName).toBe("KBD");
  });

  it("renders children", () => {
    render(
      <Kbd>
        <span data-testid="child">key</span>
      </Kbd>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("applies all size classes", () => {
    render(
      <div>
        <Kbd size="xs" data-testid="xs">
          xs
        </Kbd>
        <Kbd size="sm" data-testid="sm">
          sm
        </Kbd>
        <Kbd size="md" data-testid="md">
          md
        </Kbd>
        <Kbd size="lg" data-testid="lg">
          lg
        </Kbd>
        <Kbd size="xl" data-testid="xl">
          xl
        </Kbd>
      </div>,
    );
    expect(screen.getByTestId("xs").className).toContain("kbd-xs");
    expect(screen.getByTestId("sm").className).toContain("kbd-sm");
    expect(screen.getByTestId("md").className).toContain("kbd-md");
    expect(screen.getByTestId("lg").className).toContain("kbd-lg");
    expect(screen.getByTestId("xl").className).toContain("kbd-xl");
  });

  it("merges custom className", () => {
    render(<Kbd className="custom-class">K</Kbd>);
    expect(screen.getByText("K").className).toContain("custom-class");
  });

  it("forwards native kbd props", () => {
    render(
      <Kbd data-testid="native" aria-label="Key K">
        K
      </Kbd>,
    );
    const kbd = screen.getByTestId("native");
    expect(kbd.getAttribute("aria-label")).toBe("Key K");
  });
});

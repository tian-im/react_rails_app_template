import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { createRef } from "react";
import Countdown from "../Countdown";

afterEach(() => {
  cleanup();
});

describe("Countdown", () => {
  it("renders as a <span> with countdown class", () => {
    render(<Countdown data-testid="cd" />);
    const el = screen.getByTestId("cd");
    expect(el.tagName).toBe("SPAN");
    expect(el.className).toContain("countdown");
  });

  it("renders children", () => {
    render(
      <Countdown>
        <span data-testid="child">content</span>
      </Countdown>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("merges custom className", () => {
    render(<Countdown className="font-mono text-6xl" data-testid="styled" />);
    expect(screen.getByTestId("styled").className).toContain("font-mono");
  });

  it("forwards native span props", () => {
    render(<Countdown data-testid="native" aria-label="Countdown" />);
    expect(screen.getByTestId("native").getAttribute("aria-label")).toBe(
      "Countdown",
    );
  });
});

describe("Countdown.Item", () => {
  it("renders as a <span> with required value", () => {
    render(<Countdown.Item value={59} data-testid="item" />);
    const el = screen.getByTestId("item");
    expect(el).toBeDefined();
    expect(el.tagName).toBe("SPAN");
  });

  it("sets the --value CSS variable", () => {
    render(<Countdown.Item value={59} data-testid="item" />);
    const el = screen.getByTestId("item");
    expect(el.style.getPropertyValue("--value")).toBe("59");
  });

  it("sets the --digits CSS variable", () => {
    render(<Countdown.Item value={59} digits={2} data-testid="item" />);
    const el = screen.getByTestId("item");
    expect(el.style.getPropertyValue("--digits")).toBe("2");
  });

  it('has aria-live="polite" and aria-label matching value', () => {
    render(<Countdown.Item value={59} data-testid="item" />);
    const el = screen.getByTestId("item");
    expect(el.getAttribute("aria-live")).toBe("polite");
    expect(el.getAttribute("aria-label")).toBe("59");
  });

  it("renders children", () => {
    render(<Countdown.Item value={59}>Fifty nine</Countdown.Item>);
    expect(screen.getByText("Fifty nine")).toBeDefined();
  });

  it("defaults to showing value text", () => {
    render(<Countdown.Item value={59} />);
    expect(screen.getByText("59")).toBeDefined();
  });

  it("merges custom className", () => {
    render(
      <Countdown.Item
        value={59}
        className="text-primary"
        data-testid="styled"
      />,
    );
    expect(screen.getByTestId("styled").className).toContain("text-primary");
  });

  it("forwards ref to the span element", () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Countdown.Item ref={ref} value={59} />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
    expect(ref.current?.tagName).toBe("SPAN");
  });
});

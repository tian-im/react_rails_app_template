import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Skeleton from "../Skeleton";

afterEach(() => {
  cleanup();
});

describe("Skeleton", () => {
  it("renders with default props", () => {
    render(<Skeleton data-testid="skeleton" className="w-32 h-32" />);
    const el = screen.getByTestId("skeleton");
    expect(el).toBeDefined();
    expect(el.className).toContain("skeleton");
  });

  it("renders as a <div> element", () => {
    render(<Skeleton data-testid="skeleton" />);
    expect(screen.getByTestId("skeleton").tagName).toBe("DIV");
  });

  it("renders children", () => {
    render(<Skeleton text>Loading text...</Skeleton>);
    expect(screen.getByText("Loading text...")).toBeDefined();
  });

  it("applies skeleton-text class", () => {
    render(<Skeleton text data-testid="text" />);
    expect(screen.getByTestId("text").className).toContain("skeleton-text");
  });

  it("merges custom className", () => {
    render(
      <Skeleton className="w-32 h-32 rounded-full" data-testid="styled" />,
    );
    const el = screen.getByTestId("styled");
    expect(el.className).toContain("w-32");
    expect(el.className).toContain("rounded-full");
  });

  it('renders as a <span> when as="span"', () => {
    render(<Skeleton as="span" data-testid="span" />);
    expect(screen.getByTestId("span").tagName).toBe("SPAN");
    expect(screen.getByTestId("span").className).toContain("skeleton");
  });

  it("forwards native props", () => {
    render(<Skeleton data-testid="native" aria-label="Loading" />);
    expect(screen.getByTestId("native").getAttribute("aria-label")).toBe(
      "Loading",
    );
  });
});

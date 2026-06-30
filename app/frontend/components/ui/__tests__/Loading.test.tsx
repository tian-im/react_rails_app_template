import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Loading from "../Loading";

afterEach(() => {
  cleanup();
});

describe("Loading", () => {
  it("renders with default props", () => {
    render(<Loading data-testid="loading" />);
    const el = screen.getByTestId("loading");
    expect(el).toBeDefined();
    expect(el.className).toContain("loading");
    expect(el.className).toContain("loading-spinner");
  });

  it("renders as a <span> element", () => {
    render(<Loading data-testid="loading" />);
    expect(screen.getByTestId("loading").tagName).toBe("SPAN");
  });

  it("applies all variant classes", () => {
    render(
      <div>
        <Loading variant="spinner" data-testid="spinner" />
        <Loading variant="dots" data-testid="dots" />
        <Loading variant="ring" data-testid="ring" />
        <Loading variant="ball" data-testid="ball" />
        <Loading variant="bars" data-testid="bars" />
        <Loading variant="infinity" data-testid="infinity" />
      </div>,
    );
    expect(screen.getByTestId("spinner").className).toContain(
      "loading-spinner",
    );
    expect(screen.getByTestId("dots").className).toContain("loading-dots");
    expect(screen.getByTestId("ring").className).toContain("loading-ring");
    expect(screen.getByTestId("ball").className).toContain("loading-ball");
    expect(screen.getByTestId("bars").className).toContain("loading-bars");
    expect(screen.getByTestId("infinity").className).toContain(
      "loading-infinity",
    );
  });

  it("applies all size classes", () => {
    render(
      <div>
        <Loading size="xs" data-testid="xs" />
        <Loading size="sm" data-testid="sm" />
        <Loading size="md" data-testid="md" />
        <Loading size="lg" data-testid="lg" />
        <Loading size="xl" data-testid="xl" />
      </div>,
    );
    expect(screen.getByTestId("xs").className).toContain("loading-xs");
    expect(screen.getByTestId("sm").className).toContain("loading-sm");
    expect(screen.getByTestId("md").className).toContain("loading-md");
    expect(screen.getByTestId("lg").className).toContain("loading-lg");
    expect(screen.getByTestId("xl").className).toContain("loading-xl");
  });

  it("applies variant and size together", () => {
    render(<Loading variant="dots" size="lg" data-testid="combined" />);
    const el = screen.getByTestId("combined");
    expect(el.className).toContain("loading");
    expect(el.className).toContain("loading-dots");
    expect(el.className).toContain("loading-lg");
  });

  it("merges custom className", () => {
    render(<Loading className="text-primary" data-testid="styled" />);
    expect(screen.getByTestId("styled").className).toContain("text-primary");
  });

  it("forwards native span props", () => {
    render(<Loading data-testid="native" aria-label="Loading" />);
    expect(screen.getByTestId("native").getAttribute("aria-label")).toBe(
      "Loading",
    );
  });
});

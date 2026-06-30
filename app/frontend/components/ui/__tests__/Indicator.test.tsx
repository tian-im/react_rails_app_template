import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Indicator from "../Indicator";

afterEach(() => {
  cleanup();
});

describe("Indicator", () => {
  it("renders as a <div> with indicator class", () => {
    render(<Indicator data-testid="indicator" />);
    const el = screen.getByTestId("indicator");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("indicator");
  });

  it("renders children", () => {
    render(
      <Indicator>
        <span data-testid="child">item</span>
      </Indicator>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("merges custom className", () => {
    render(<Indicator className="max-w-xs" data-testid="styled" />);
    expect(screen.getByTestId("styled").className).toContain("max-w-xs");
  });

  it("forwards native div props", () => {
    render(<Indicator data-testid="native" aria-label="Indicator" />);
    expect(screen.getByTestId("native").getAttribute("aria-label")).toBe(
      "Indicator",
    );
  });
});

describe("Indicator.Item", () => {
  it("renders as a <span> with indicator-item class", () => {
    render(<Indicator.Item data-testid="item">badge</Indicator.Item>);
    const el = screen.getByTestId("item");
    expect(el.tagName).toBe("SPAN");
    expect(el.className).toContain("indicator-item");
    expect(el.textContent).toBe("badge");
  });

  it("defaults to top-end (no placement modifier classes)", () => {
    render(<Indicator.Item data-testid="item">badge</Indicator.Item>);
    const el = screen.getByTestId("item");
    expect(el.className).not.toContain("indicator-start");
    expect(el.className).not.toContain("indicator-center");
    expect(el.className).not.toContain("indicator-end");
    expect(el.className).not.toContain("indicator-top");
    expect(el.className).not.toContain("indicator-middle");
    expect(el.className).not.toContain("indicator-bottom");
  });

  it("applies horizontal start", () => {
    render(
      <Indicator.Item horizontal="start" data-testid="item">
        badge
      </Indicator.Item>,
    );
    expect(screen.getByTestId("item").className).toContain("indicator-start");
  });

  it("applies horizontal center", () => {
    render(
      <Indicator.Item horizontal="center" data-testid="item">
        badge
      </Indicator.Item>,
    );
    expect(screen.getByTestId("item").className).toContain("indicator-center");
  });

  it("applies vertical middle", () => {
    render(
      <Indicator.Item vertical="middle" data-testid="item">
        badge
      </Indicator.Item>,
    );
    expect(screen.getByTestId("item").className).toContain("indicator-middle");
  });

  it("applies vertical bottom", () => {
    render(
      <Indicator.Item vertical="bottom" data-testid="item">
        badge
      </Indicator.Item>,
    );
    expect(screen.getByTestId("item").className).toContain("indicator-bottom");
  });

  it("applies both horizontal and vertical placement", () => {
    render(
      <Indicator.Item horizontal="start" vertical="bottom" data-testid="item">
        badge
      </Indicator.Item>,
    );
    const el = screen.getByTestId("item");
    expect(el.className).toContain("indicator-start");
    expect(el.className).toContain("indicator-bottom");
  });

  it("merges custom className", () => {
    render(
      <Indicator.Item className="badge badge-primary" data-testid="styled">
        New
      </Indicator.Item>,
    );
    const el = screen.getByTestId("styled");
    expect(el.className).toContain("indicator-item");
    expect(el.className).toContain("badge-primary");
  });

  it("forwards native span props", () => {
    render(<Indicator.Item data-testid="native" aria-label="Indicator" />);
    expect(screen.getByTestId("native").getAttribute("aria-label")).toBe(
      "Indicator",
    );
  });

  it("does not create extra wrapper span when child is a single element", () => {
    render(
      <Indicator.Item horizontal="center" vertical="middle">
        <span data-testid="inner" className="badge badge-primary">
          badge
        </span>
      </Indicator.Item>,
    );
    const inner = screen.getByTestId("inner");
    expect(inner.className).toContain("indicator-item");
    expect(inner.className).toContain("indicator-center");
    expect(inner.className).toContain("indicator-middle");
    expect(inner.className).toContain("badge-primary");
    expect(inner.textContent).toBe("badge");
    // No extra wrapper span with indicator-item
    expect(inner.parentElement?.className).not.toContain("indicator-item");
  });

  it("merges data-testid onto cloned child element", () => {
    render(
      <Indicator.Item horizontal="start" data-testid="cloned">
        <span>content</span>
      </Indicator.Item>,
    );
    const el = screen.getByTestId("cloned");
    expect(el.tagName).toBe("SPAN");
    expect(el.className).toContain("indicator-item");
    expect(el.className).toContain("indicator-start");
    expect(el.textContent).toBe("content");
  });
});

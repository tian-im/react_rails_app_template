import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Tooltip from "../Tooltip";

afterEach(() => {
  cleanup();
});

describe("Tooltip", () => {
  it("renders as a <div> with tooltip class", () => {
    render(<Tooltip data-testid="tip" />);
    const el = screen.getByTestId("tip");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("tooltip");
  });

  it("applies position class (top by default)", () => {
    render(<Tooltip data-testid="tip" />);
    expect(screen.getByTestId("tip").className).toContain("tooltip-top");
  });

  it("applies different positions", () => {
    render(
      <div>
        <Tooltip position="bottom" data-testid="bottom" />
        <Tooltip position="left" data-testid="left" />
        <Tooltip position="right" data-testid="right" />
      </div>,
    );
    expect(screen.getByTestId("bottom").className).toContain("tooltip-bottom");
    expect(screen.getByTestId("left").className).toContain("tooltip-left");
    expect(screen.getByTestId("right").className).toContain("tooltip-right");
  });

  it("applies alignment classes", () => {
    render(
      <div>
        <Tooltip align="start" data-testid="start" />
        <Tooltip align="center" data-testid="center" />
        <Tooltip align="end" data-testid="end" />
      </div>,
    );
    expect(screen.getByTestId("start").className).toContain("tooltip-start");
    expect(screen.getByTestId("center").className).toContain("tooltip-center");
    expect(screen.getByTestId("end").className).toContain("tooltip-end");
  });

  it("applies open class", () => {
    render(<Tooltip open data-testid="open" />);
    expect(screen.getByTestId("open").className).toContain("tooltip-open");
  });

  it("applies color classes", () => {
    render(
      <div>
        <Tooltip color="primary" data-testid="primary" />
        <Tooltip color="info" data-testid="info" />
        <Tooltip color="error" data-testid="error" />
      </div>,
    );
    expect(screen.getByTestId("primary").className).toContain(
      "tooltip-primary",
    );
    expect(screen.getByTestId("info").className).toContain("tooltip-info");
    expect(screen.getByTestId("error").className).toContain("tooltip-error");
  });

  it("sets data-tip attribute", () => {
    render(<Tooltip tip="hello" data-testid="tip" />);
    expect(screen.getByTestId("tip").getAttribute("data-tip")).toBe("hello");
  });

  it("renders children", () => {
    render(
      <Tooltip>
        <button data-testid="child">Click</button>
      </Tooltip>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("merges custom className", () => {
    render(<Tooltip className="my-6" data-testid="styled" />);
    expect(screen.getByTestId("styled").className).toContain("my-6");
  });

  it("forwards native div props", () => {
    render(<Tooltip data-testid="native" aria-label="Tooltip" />);
    expect(screen.getByTestId("native").getAttribute("aria-label")).toBe(
      "Tooltip",
    );
  });
});

describe("Tooltip.Content", () => {
  it("renders as a <div> with tooltip-content class", () => {
    render(
      <Tooltip.Content data-testid="content">rich content</Tooltip.Content>,
    );
    const el = screen.getByTestId("content");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("tooltip-content");
    expect(el.textContent).toBe("rich content");
  });
});

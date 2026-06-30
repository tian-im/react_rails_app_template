import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Toast from "../Toast";

afterEach(() => {
  cleanup();
});

describe("Toast", () => {
  it("renders as a <div> with toast class", () => {
    render(<Toast data-testid="toast" />);
    const el = screen.getByTestId("toast");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("toast");
  });

  it("defaults to bottom-end (no placement modifier classes)", () => {
    render(<Toast data-testid="toast" />);
    const el = screen.getByTestId("toast");
    expect(el.className).not.toContain("toast-start");
    expect(el.className).not.toContain("toast-center");
    expect(el.className).not.toContain("toast-end");
    expect(el.className).not.toContain("toast-top");
    expect(el.className).not.toContain("toast-middle");
    expect(el.className).not.toContain("toast-bottom");
  });

  it("applies horizontal start", () => {
    render(<Toast horizontal="start" data-testid="toast" />);
    expect(screen.getByTestId("toast").className).toContain("toast-start");
  });

  it("applies horizontal center", () => {
    render(<Toast horizontal="center" data-testid="toast" />);
    expect(screen.getByTestId("toast").className).toContain("toast-center");
  });

  it("applies vertical top", () => {
    render(<Toast vertical="top" data-testid="toast" />);
    expect(screen.getByTestId("toast").className).toContain("toast-top");
  });

  it("applies vertical middle", () => {
    render(<Toast vertical="middle" data-testid="toast" />);
    expect(screen.getByTestId("toast").className).toContain("toast-middle");
  });

  it("applies both horizontal and vertical placement", () => {
    render(<Toast horizontal="start" vertical="top" data-testid="toast" />);
    const el = screen.getByTestId("toast");
    expect(el.className).toContain("toast-start");
    expect(el.className).toContain("toast-top");
  });

  it("renders children", () => {
    render(
      <Toast>
        <span data-testid="child">notification</span>
      </Toast>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("merges custom className", () => {
    render(<Toast className="absolute" data-testid="styled" />);
    expect(screen.getByTestId("styled").className).toContain("absolute");
  });

  it("forwards native div props", () => {
    render(<Toast data-testid="native" aria-label="Toast container" />);
    expect(screen.getByTestId("native").getAttribute("aria-label")).toBe(
      "Toast container",
    );
  });
});

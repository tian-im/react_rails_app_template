import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Join from "../Join";

afterEach(() => {
  cleanup();
});

describe("Join", () => {
  it("renders as a <div> with join class", () => {
    render(<Join data-testid="join" />);
    const el = screen.getByTestId("join");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("join");
  });

  it("applies vertical class", () => {
    render(<Join vertical data-testid="join" />);
    expect(screen.getByTestId("join").className).toContain("join-vertical");
  });

  it("applies horizontal class", () => {
    render(<Join horizontal data-testid="join-h" />);
    expect(screen.getByTestId("join-h").className).toContain("join-horizontal");
  });

  it("renders children", () => {
    render(
      <Join>
        <span data-testid="child">item</span>
      </Join>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("merges custom className", () => {
    render(<Join className="lg:join-horizontal" data-testid="styled" />);
    expect(screen.getByTestId("styled").className).toContain(
      "lg:join-horizontal",
    );
  });

  it("forwards native div props", () => {
    render(<Join data-testid="native" aria-label="Button group" />);
    expect(screen.getByTestId("native").getAttribute("aria-label")).toBe(
      "Button group",
    );
  });
});

describe("Join.Item", () => {
  it("renders as a <div> with join-item class", () => {
    render(<Join.Item data-testid="item">content</Join.Item>);
    const el = screen.getByTestId("item");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("join-item");
    expect(el.textContent).toBe("content");
  });

  it('renders as a <button> when as="button"', () => {
    render(
      <Join.Item as="button" data-testid="btn">
        Click
      </Join.Item>,
    );
    const el = screen.getByTestId("btn");
    expect(el.tagName).toBe("BUTTON");
    expect(el.className).toContain("join-item");
  });

  it('renders as an <input> when as="input"', () => {
    render(<Join.Item as="input" data-testid="input" placeholder="test" />);
    const el = screen.getByTestId("input");
    expect(el.tagName).toBe("INPUT");
    expect(el.className).toContain("join-item");
  });

  it("merges custom className", () => {
    render(
      <Join.Item className="btn" data-testid="styled">
        Btn
      </Join.Item>,
    );
    const el = screen.getByTestId("styled");
    expect(el.className).toContain("join-item");
    expect(el.className).toContain("btn");
  });
});

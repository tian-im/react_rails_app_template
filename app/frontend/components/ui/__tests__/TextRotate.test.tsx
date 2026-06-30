import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import TextRotate from "../TextRotate";

afterEach(() => {
  cleanup();
});

describe("TextRotate", () => {
  it("renders a span with text-rotate class", () => {
    render(
      <TextRotate data-testid="tr">
        <span>
          <span>ONE</span>
        </span>
      </TextRotate>,
    );
    const el = screen.getByTestId("tr");
    expect(el.tagName).toBe("SPAN");
    expect(el.className).toContain("text-rotate");
  });

  it("renders children", () => {
    render(
      <TextRotate data-testid="tr">
        <span data-testid="inner">
          <span>ONE</span>
          <span>TWO</span>
          <span>THREE</span>
        </span>
      </TextRotate>,
    );
    expect(screen.getByTestId("inner")).toBeDefined();
    const el = screen.getByTestId("tr");
    expect(el.children).toHaveLength(1);
  });

  it("merges custom className", () => {
    render(
      <TextRotate data-testid="tr" className="text-7xl font-title">
        <span>
          <span>ONE</span>
        </span>
      </TextRotate>,
    );
    expect(screen.getByTestId("tr").className).toContain("text-7xl");
    expect(screen.getByTestId("tr").className).toContain("font-title");
  });

  it("forwards additional props", () => {
    render(
      <TextRotate data-testid="tr">
        <span>
          <span>ONE</span>
        </span>
      </TextRotate>,
    );
    expect(screen.getByTestId("tr")).toBeDefined();
  });
});

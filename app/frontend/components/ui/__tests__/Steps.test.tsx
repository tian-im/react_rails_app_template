import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Steps from "../Steps";

afterEach(() => {
  cleanup();
});

describe("Steps", () => {
  it("renders a ul with steps class", () => {
    render(
      <Steps data-testid="steps">
        <Steps.Item>step</Steps.Item>
      </Steps>,
    );
    const el = screen.getByTestId("steps");
    expect(el.tagName).toBe("UL");
    expect(el.className).toContain("steps");
  });

  it("applies steps-vertical", () => {
    render(
      <Steps data-testid="steps" vertical>
        <Steps.Item>step</Steps.Item>
      </Steps>,
    );
    expect(screen.getByTestId("steps").className).toContain("steps-vertical");
  });

  it("applies steps-horizontal", () => {
    render(
      <Steps data-testid="steps" horizontal>
        <Steps.Item>step</Steps.Item>
      </Steps>,
    );
    expect(screen.getByTestId("steps").className).toContain("steps-horizontal");
  });

  it("renders Item with step class", () => {
    render(
      <Steps>
        <Steps.Item data-testid="item">Register</Steps.Item>
      </Steps>,
    );
    const el = screen.getByTestId("item");
    expect(el.tagName).toBe("LI");
    expect(el.className).toContain("step");
  });

  it("applies color to Item", () => {
    render(
      <Steps>
        <Steps.Item data-testid="item" color="primary">
          Register
        </Steps.Item>
      </Steps>,
    );
    expect(screen.getByTestId("item").className).toContain("step-primary");
  });

  it("applies all color variants", () => {
    const colors = [
      "neutral",
      "primary",
      "secondary",
      "accent",
      "info",
      "success",
      "warning",
      "error",
    ] as const;
    for (const color of colors) {
      const { unmount } = render(
        <Steps>
          <Steps.Item data-testid={`item-${color}`} color={color}>
            {color}
          </Steps.Item>
        </Steps>,
      );
      expect(screen.getByTestId(`item-${color}`).className).toContain(
        `step-${color}`,
      );
      unmount();
    }
  });

  it("renders Icon with step-icon class", () => {
    render(
      <Steps>
        <Steps.Item>
          <Steps.Icon data-testid="icon">😕</Steps.Icon>
          Step 1
        </Steps.Item>
      </Steps>,
    );
    const el = screen.getByTestId("icon");
    expect(el.tagName).toBe("SPAN");
    expect(el.className).toContain("step-icon");
  });

  it("passes data-content to Item", () => {
    render(
      <Steps>
        <Steps.Item data-testid="item" data-content="✓">
          Step
        </Steps.Item>
      </Steps>,
    );
    expect(screen.getByTestId("item").getAttribute("data-content")).toBe("✓");
  });

  it("merges custom className on container", () => {
    render(
      <Steps data-testid="steps" className="w-full">
        <Steps.Item>step</Steps.Item>
      </Steps>,
    );
    expect(screen.getByTestId("steps").className).toContain("w-full");
  });

  it("renders multiple items", () => {
    render(
      <Steps data-testid="steps">
        <Steps.Item data-testid="item1">1</Steps.Item>
        <Steps.Item data-testid="item2">2</Steps.Item>
        <Steps.Item data-testid="item3">3</Steps.Item>
      </Steps>,
    );
    expect(screen.getByTestId("item1")).toBeDefined();
    expect(screen.getByTestId("item2")).toBeDefined();
    expect(screen.getByTestId("item3")).toBeDefined();
  });
});

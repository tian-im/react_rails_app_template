import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Dock from "../Dock";

afterEach(() => {
  cleanup();
});

describe("Dock", () => {
  it("renders a div with the dock class", () => {
    render(
      <Dock data-testid="dock">
        <button>Item</button>
      </Dock>,
    );
    const el = screen.getByTestId("dock");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("dock");
  });

  it("renders children", () => {
    render(
      <Dock>
        <button data-testid="child">Item</button>
      </Dock>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("applies all size classes", () => {
    render(
      <div>
        <Dock size="xs" data-testid="xs">
          <button>Item</button>
        </Dock>
        <Dock size="sm" data-testid="sm">
          <button>Item</button>
        </Dock>
        <Dock size="md" data-testid="md">
          <button>Item</button>
        </Dock>
        <Dock size="lg" data-testid="lg">
          <button>Item</button>
        </Dock>
        <Dock size="xl" data-testid="xl">
          <button>Item</button>
        </Dock>
      </div>,
    );
    expect(screen.getByTestId("xs").className).toContain("dock-xs");
    expect(screen.getByTestId("sm").className).toContain("dock-sm");
    expect(screen.getByTestId("md").className).toContain("dock-md");
    expect(screen.getByTestId("lg").className).toContain("dock-lg");
    expect(screen.getByTestId("xl").className).toContain("dock-xl");
  });

  it("renders Label with dock-label class", () => {
    render(
      <Dock>
        <button>
          <Dock.Label data-testid="label">Home</Dock.Label>
        </button>
      </Dock>,
    );
    const el = screen.getByTestId("label");
    expect(el.tagName).toBe("SPAN");
    expect(el.className).toContain("dock-label");
  });

  it("renders Label with custom className", () => {
    render(
      <Dock>
        <button>
          <Dock.Label data-testid="label" className="custom">
            Home
          </Dock.Label>
        </button>
      </Dock>,
    );
    expect(screen.getByTestId("label").className).toContain("dock-label");
    expect(screen.getByTestId("label").className).toContain("custom");
  });

  it("renders without Label as icon-only", () => {
    render(
      <Dock data-testid="dock">
        <button data-testid="icon-btn">
          <svg data-testid="icon" />
        </button>
      </Dock>,
    );
    expect(screen.getByTestId("dock")).toBeDefined();
    expect(screen.getByTestId("icon-btn")).toBeDefined();
    expect(screen.getByTestId("icon")).toBeDefined();
  });

  it("merges custom className", () => {
    render(
      <Dock data-testid="dock" className="bg-neutral text-neutral-content">
        <button>Item</button>
      </Dock>,
    );
    expect(screen.getByTestId("dock").className).toContain("dock");
    expect(screen.getByTestId("dock").className).toContain("bg-neutral");
    expect(screen.getByTestId("dock").className).toContain(
      "text-neutral-content",
    );
  });

  it("forwards additional props", () => {
    render(
      <Dock data-testid="test-dock">
        <button>Item</button>
      </Dock>,
    );
    expect(screen.getByTestId("test-dock")).toBeDefined();
  });
});

describe("Dock.Item", () => {
  it("renders a button with dock-active class when active", () => {
    render(
      <Dock>
        <Dock.Item data-testid="item" active>
          Home
        </Dock.Item>
      </Dock>,
    );
    const el = screen.getByTestId("item");
    expect(el.tagName).toBe("BUTTON");
    expect(el.className).toContain("dock-active");
  });

  it("renders without dock-active when not active", () => {
    render(
      <Dock>
        <Dock.Item data-testid="item">Home</Dock.Item>
      </Dock>,
    );
    expect(screen.getByTestId("item").className).not.toContain("dock-active");
  });

  it("renders Label child inside Item", () => {
    render(
      <Dock>
        <Dock.Item data-testid="item">
          <Dock.Label data-testid="label">Home</Dock.Label>
        </Dock.Item>
      </Dock>,
    );
    expect(screen.getByTestId("label")).toBeDefined();
  });

  it("merges custom className", () => {
    render(
      <Dock>
        <Dock.Item data-testid="item" className="custom">
          Home
        </Dock.Item>
      </Dock>,
    );
    expect(screen.getByTestId("item").className).toContain("custom");
  });
});

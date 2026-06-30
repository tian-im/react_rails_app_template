import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Aura from "../Aura";

afterEach(() => {
  cleanup();
});

describe("Aura", () => {
  it("renders a div with the aura class", () => {
    render(<Aura>Content</Aura>);
    const el = screen.getByText("Content");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("aura");
  });

  it("renders children", () => {
    render(
      <Aura>
        <strong data-testid="child">Bold</strong>
      </Aura>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("applies all variant classes", () => {
    render(
      <div>
        <Aura variant="dual" data-testid="dual" />
        <Aura variant="rainbow" data-testid="rainbow" />
        <Aura variant="holo" data-testid="holo" />
        <Aura variant="gold" data-testid="gold" />
        <Aura variant="silver" data-testid="silver" />
        <Aura variant="glow" data-testid="glow" />
      </div>,
    );
    expect(screen.getByTestId("dual").className).toContain("aura-dual");
    expect(screen.getByTestId("rainbow").className).toContain("aura-rainbow");
    expect(screen.getByTestId("holo").className).toContain("aura-holo");
    expect(screen.getByTestId("gold").className).toContain("aura-gold");
    expect(screen.getByTestId("silver").className).toContain("aura-silver");
    expect(screen.getByTestId("glow").className).toContain("aura-glow");
  });

  it("applies all size classes", () => {
    render(
      <div>
        <Aura size="xs" data-testid="xs" />
        <Aura size="sm" data-testid="sm" />
        <Aura size="md" data-testid="md" />
        <Aura size="lg" data-testid="lg" />
        <Aura size="xl" data-testid="xl" />
      </div>,
    );
    expect(screen.getByTestId("xs").className).toContain("aura-xs");
    expect(screen.getByTestId("sm").className).toContain("aura-sm");
    expect(screen.getByTestId("md").className).toContain("aura-md");
    expect(screen.getByTestId("lg").className).toContain("aura-lg");
    expect(screen.getByTestId("xl").className).toContain("aura-xl");
  });

  it("applies variant and size together", () => {
    render(<Aura variant="rainbow" size="lg" data-testid="combined" />);
    const el = screen.getByTestId("combined");
    expect(el.className).toContain("aura");
    expect(el.className).toContain("aura-rainbow");
    expect(el.className).toContain("aura-lg");
  });

  it("merges custom className", () => {
    render(<Aura className="text-orange-600">Styled</Aura>);
    const el = screen.getByText("Styled");
    expect(el.className).toContain("aura");
    expect(el.className).toContain("text-orange-600");
  });

  it("forwards additional props", () => {
    render(<Aura data-testid="test-aura">Test</Aura>);
    expect(screen.getByTestId("test-aura")).toBeDefined();
  });
});

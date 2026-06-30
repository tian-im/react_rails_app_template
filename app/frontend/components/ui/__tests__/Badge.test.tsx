import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Badge from "../Badge";

afterEach(() => {
  cleanup();
});

describe("Badge", () => {
  it("renders a <span> by default with the badge class", () => {
    render(<Badge>Content</Badge>);
    const el = screen.getByText("Content");
    expect(el.tagName).toBe("SPAN");
    expect(el.className).toContain("badge");
  });

  it('renders as a <div> when as="div"', () => {
    render(<Badge as="div">Content</Badge>);
    const el = screen.getByText("Content");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("badge");
  });

  it('renders as an <a> when as="a"', () => {
    render(
      <Badge as="a" href="/tag">
        Link
      </Badge>,
    );
    const el = screen.getByText("Link");
    expect(el.tagName).toBe("A");
    expect(el.getAttribute("href")).toBe("/tag");
    expect(el.className).toContain("badge");
  });

  it("renders children", () => {
    render(
      <Badge>
        <strong data-testid="child">Bold</strong>
      </Badge>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("applies all color classes", () => {
    render(
      <div>
        <Badge color="neutral" data-testid="neutral" />
        <Badge color="primary" data-testid="primary" />
        <Badge color="secondary" data-testid="secondary" />
        <Badge color="accent" data-testid="accent" />
        <Badge color="info" data-testid="info" />
        <Badge color="success" data-testid="success" />
        <Badge color="warning" data-testid="warning" />
        <Badge color="error" data-testid="error" />
      </div>,
    );
    expect(screen.getByTestId("neutral").className).toContain("badge-neutral");
    expect(screen.getByTestId("primary").className).toContain("badge-primary");
    expect(screen.getByTestId("secondary").className).toContain(
      "badge-secondary",
    );
    expect(screen.getByTestId("accent").className).toContain("badge-accent");
    expect(screen.getByTestId("info").className).toContain("badge-info");
    expect(screen.getByTestId("success").className).toContain("badge-success");
    expect(screen.getByTestId("warning").className).toContain("badge-warning");
    expect(screen.getByTestId("error").className).toContain("badge-error");
  });

  it("applies all size classes", () => {
    render(
      <div>
        <Badge size="xs" data-testid="xs" />
        <Badge size="sm" data-testid="sm" />
        <Badge size="md" data-testid="md" />
        <Badge size="lg" data-testid="lg" />
        <Badge size="xl" data-testid="xl" />
      </div>,
    );
    expect(screen.getByTestId("xs").className).toContain("badge-xs");
    expect(screen.getByTestId("sm").className).toContain("badge-sm");
    expect(screen.getByTestId("md").className).toContain("badge-md");
    expect(screen.getByTestId("lg").className).toContain("badge-lg");
    expect(screen.getByTestId("xl").className).toContain("badge-xl");
  });

  it("applies all variant classes", () => {
    render(
      <div>
        <Badge variant="outline" data-testid="outline" />
        <Badge variant="dash" data-testid="dash" />
        <Badge variant="soft" data-testid="soft" />
        <Badge variant="ghost" data-testid="ghost" />
      </div>,
    );
    expect(screen.getByTestId("outline").className).toContain("badge-outline");
    expect(screen.getByTestId("dash").className).toContain("badge-dash");
    expect(screen.getByTestId("soft").className).toContain("badge-soft");
    expect(screen.getByTestId("ghost").className).toContain("badge-ghost");
  });

  it("applies color, size, and variant together", () => {
    render(
      <Badge color="primary" size="lg" variant="soft" data-testid="combined" />,
    );
    const el = screen.getByTestId("combined");
    expect(el.className).toContain("badge");
    expect(el.className).toContain("badge-primary");
    expect(el.className).toContain("badge-lg");
    expect(el.className).toContain("badge-soft");
  });

  it("merges custom className", () => {
    render(<Badge className="custom-class">Styled</Badge>);
    const el = screen.getByText("Styled");
    expect(el.className).toContain("badge");
    expect(el.className).toContain("custom-class");
  });

  it("forwards additional props", () => {
    render(<Badge data-testid="test-badge">Test</Badge>);
    expect(screen.getByTestId("test-badge")).toBeDefined();
  });
});

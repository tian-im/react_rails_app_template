import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Link from "../Link";

afterEach(() => {
  cleanup();
});

describe("Link", () => {
  it("renders an <a> by default with the link class", () => {
    render(<Link>Click me</Link>);
    const el = screen.getByText("Click me");
    expect(el.tagName).toBe("A");
    expect(el.className).toContain("link");
  });

  it('renders as a <button> when as="button"', () => {
    render(<Link as="button">Click me</Link>);
    const el = screen.getByText("Click me");
    expect(el.tagName).toBe("BUTTON");
    expect(el.className).toContain("link");
  });

  it('defaults type="button" when as="button"', () => {
    render(<Link as="button">Click me</Link>);
    const el = screen.getByText("Click me");
    expect(el).toHaveAttribute("type", "button");
  });

  it('allows overriding type when as="button"', () => {
    render(
      <Link as="button" type="submit">
        Submit
      </Link>,
    );
    const el = screen.getByText("Submit");
    expect(el).toHaveAttribute("type", "submit");
  });

  it('renders as a <span> when as="span"', () => {
    render(<Link as="span">Click me</Link>);
    const el = screen.getByText("Click me");
    expect(el.tagName).toBe("SPAN");
    expect(el.className).toContain("link");
  });

  it("applies color classes correctly", () => {
    const colors = [
      { prop: "neutral", expected: "link-neutral" },
      { prop: "primary", expected: "link-primary" },
      { prop: "secondary", expected: "link-secondary" },
      { prop: "accent", expected: "link-accent" },
      { prop: "info", expected: "link-info" },
      { prop: "success", expected: "link-success" },
      { prop: "warning", expected: "link-warning" },
      { prop: "error", expected: "link-error" },
    ] as const;

    colors.forEach(({ prop, expected }) => {
      cleanup();
      render(<Link color={prop}>{prop}</Link>);
      const el = screen.getByText(prop);
      expect(el.className).toContain(expected);
    });
  });

  it("applies link-hover class when hover is true", () => {
    render(<Link hover>Hover me</Link>);
    const el = screen.getByText("Hover me");
    expect(el.className).toContain("link-hover");
  });

  it("does not apply link-hover class when hover is false", () => {
    render(<Link>No hover</Link>);
    const el = screen.getByText("No hover");
    expect(el.className).not.toContain("link-hover");
  });

  it("merges custom className", () => {
    render(<Link className="text-lg font-bold">Styled</Link>);
    const el = screen.getByText("Styled");
    expect(el.className).toContain("link");
    expect(el.className).toContain("text-lg");
    expect(el.className).toContain("font-bold");
  });

  it("forwards additional props", () => {
    render(
      <Link href="/test" data-testid="test-link">
        Link
      </Link>,
    );
    const el = screen.getByTestId("test-link");
    expect(el.getAttribute("href")).toBe("/test");
  });

  it("renders children", () => {
    render(
      <Link>
        <strong>Bold link</strong>
      </Link>,
    );
    expect(screen.getByText("Bold link").tagName).toBe("STRONG");
  });
});

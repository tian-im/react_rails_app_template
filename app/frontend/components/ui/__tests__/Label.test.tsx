import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Label from "../Label";

afterEach(() => {
  cleanup();
});

describe("Label", () => {
  it("renders a <span> by default with the label class", () => {
    render(<Label>https://</Label>);
    const el = screen.getByText("https://");
    expect(el.tagName).toBe("SPAN");
    expect(el.className).toContain("label");
  });

  it('renders as a <p> when as="p"', () => {
    render(<Label as="p">Optional</Label>);
    const el = screen.getByText("Optional");
    expect(el.tagName).toBe("P");
    expect(el.className).toContain("label");
  });

  it('renders as a <label> when as="label"', () => {
    render(
      <Label as="label" htmlFor="email">
        Email
      </Label>,
    );
    const el = screen.getByText("Email");
    expect(el.tagName).toBe("LABEL");
    expect(el.getAttribute("for")).toBe("email");
  });

  it('renders as a <div> when as="div"', () => {
    render(<Label as="div">Content</Label>);
    const el = screen.getByText("Content");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("label");
  });

  it("merges custom className", () => {
    render(<Label className="text-lg">Styled</Label>);
    const el = screen.getByText("Styled");
    expect(el.className).toContain("label");
    expect(el.className).toContain("text-lg");
  });

  it("forwards additional props", () => {
    render(<Label data-testid="test-label">Test</Label>);
    expect(screen.getByTestId("test-label")).toBeDefined();
  });

  it("renders children", () => {
    render(
      <Label>
        <strong>Bold label</strong>
      </Label>,
    );
    expect(screen.getByText("Bold label").tagName).toBe("STRONG");
  });
});

import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Textarea from "../Textarea";

afterEach(() => {
  cleanup();
});

describe("Textarea", () => {
  it("renders with default props", () => {
    render(<Textarea placeholder="Bio" />);
    const textarea = screen.getByPlaceholderText("Bio");
    expect(textarea).toBeDefined();
    expect(textarea.className).toContain("textarea");
  });

  it("renders as a <textarea> element", () => {
    render(<Textarea placeholder="test" />);
    const textarea = screen.getByPlaceholderText("test");
    expect(textarea.tagName).toBe("TEXTAREA");
  });

  it("applies ghost class", () => {
    render(<Textarea ghost placeholder="Ghost" />);
    expect(screen.getByPlaceholderText("Ghost").className).toContain(
      "textarea-ghost",
    );
  });

  it("applies color classes", () => {
    render(<Textarea color="primary" placeholder="Primary" />);
    expect(screen.getByPlaceholderText("Primary").className).toContain(
      "textarea-primary",
    );
  });

  it("applies all color classes", () => {
    render(
      <div>
        <Textarea color="neutral" placeholder="Neutral" />
        <Textarea color="primary" placeholder="Primary" />
        <Textarea color="secondary" placeholder="Secondary" />
        <Textarea color="accent" placeholder="Accent" />
        <Textarea color="info" placeholder="Info" />
        <Textarea color="success" placeholder="Success" />
        <Textarea color="warning" placeholder="Warning" />
        <Textarea color="error" placeholder="Error" />
      </div>,
    );
    expect(screen.getByPlaceholderText("Neutral").className).toContain(
      "textarea-neutral",
    );
    expect(screen.getByPlaceholderText("Secondary").className).toContain(
      "textarea-secondary",
    );
    expect(screen.getByPlaceholderText("Accent").className).toContain(
      "textarea-accent",
    );
    expect(screen.getByPlaceholderText("Info").className).toContain(
      "textarea-info",
    );
    expect(screen.getByPlaceholderText("Success").className).toContain(
      "textarea-success",
    );
    expect(screen.getByPlaceholderText("Warning").className).toContain(
      "textarea-warning",
    );
    expect(screen.getByPlaceholderText("Error").className).toContain(
      "textarea-error",
    );
  });

  it("applies size classes", () => {
    render(<Textarea size="lg" placeholder="lg-sized" />);
    expect(screen.getByPlaceholderText("lg-sized").className).toContain(
      "textarea-lg",
    );
  });

  it("applies all size classes", () => {
    render(
      <div>
        <Textarea size="xs" placeholder="XSmall" />
        <Textarea size="sm" placeholder="Small" />
        <Textarea size="md" placeholder="Medium" />
        <Textarea size="lg" placeholder="Large" />
        <Textarea size="xl" placeholder="XLarge" />
      </div>,
    );
    expect(screen.getByPlaceholderText("XSmall").className).toContain(
      "textarea-xs",
    );
    expect(screen.getByPlaceholderText("Small").className).toContain(
      "textarea-sm",
    );
    expect(screen.getByPlaceholderText("Medium").className).toContain(
      "textarea-md",
    );
    expect(screen.getByPlaceholderText("Large").className).toContain(
      "textarea-lg",
    );
    expect(screen.getByPlaceholderText("XLarge").className).toContain(
      "textarea-xl",
    );
  });

  it("merges custom className", () => {
    render(<Textarea className="custom-class" placeholder="Custom" />);
    expect(screen.getByPlaceholderText("Custom").className).toContain(
      "custom-class",
    );
  });

  it("renders without textarea class when plain is set", () => {
    render(<Textarea plain placeholder="Plain" />);
    expect(screen.getByPlaceholderText("Plain").className).not.toContain(
      "textarea",
    );
  });

  it("renders without color/size/ghost when plain is set", () => {
    render(
      <Textarea
        plain
        color="primary"
        size="lg"
        ghost
        placeholder="Plain styled"
      />,
    );
    const textarea = screen.getByPlaceholderText("Plain styled");
    expect(textarea.className).not.toContain("textarea");
    expect(textarea.className).not.toContain("textarea-primary");
    expect(textarea.className).not.toContain("textarea-lg");
    expect(textarea.className).not.toContain("textarea-ghost");
  });

  it("forwards native textarea props", () => {
    render(
      <Textarea
        placeholder="Native"
        required
        disabled
        rows={4}
        cols={50}
        maxLength={500}
        readOnly
      />,
    );
    const textarea = screen.getByPlaceholderText(
      "Native",
    ) as HTMLTextAreaElement;
    expect(textarea.required).toBe(true);
    expect(textarea.disabled).toBe(true);
    expect(textarea.rows).toBe(4);
    expect(textarea.cols).toBe(50);
    expect(textarea.maxLength).toBe(500);
    expect(textarea.readOnly).toBe(true);
  });
});

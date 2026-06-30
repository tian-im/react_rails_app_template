import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { Search } from "lucide-react";
import Input from "../Input";

afterEach(() => {
  cleanup();
});

describe("Input", () => {
  it("renders with default props", () => {
    render(<Input placeholder="Type here" />);
    const input = screen.getByPlaceholderText("Type here");
    expect(input).toBeDefined();
    expect(input.className).toContain("input");
  });

  it("renders as an <input> element", () => {
    render(<Input placeholder="test" />);
    const input = screen.getByPlaceholderText("test");
    expect(input.tagName).toBe("INPUT");
  });

  it("applies color classes", () => {
    render(<Input color="primary" placeholder="Primary" />);
    expect(screen.getByPlaceholderText("Primary").className).toContain(
      "input-primary",
    );
  });

  it("applies all color classes", () => {
    render(
      <div>
        <Input color="neutral" placeholder="Neutral" />
        <Input color="primary" placeholder="Primary" />
        <Input color="secondary" placeholder="Secondary" />
        <Input color="accent" placeholder="Accent" />
        <Input color="info" placeholder="Info" />
        <Input color="success" placeholder="Success" />
        <Input color="warning" placeholder="Warning" />
        <Input color="error" placeholder="Error" />
      </div>,
    );
    expect(screen.getByPlaceholderText("Neutral").className).toContain(
      "input-neutral",
    );
    expect(screen.getByPlaceholderText("Secondary").className).toContain(
      "input-secondary",
    );
    expect(screen.getByPlaceholderText("Accent").className).toContain(
      "input-accent",
    );
    expect(screen.getByPlaceholderText("Info").className).toContain(
      "input-info",
    );
    expect(screen.getByPlaceholderText("Success").className).toContain(
      "input-success",
    );
    expect(screen.getByPlaceholderText("Warning").className).toContain(
      "input-warning",
    );
    expect(screen.getByPlaceholderText("Error").className).toContain(
      "input-error",
    );
  });

  it("applies ghost class", () => {
    render(<Input ghost placeholder="Ghost" />);
    expect(screen.getByPlaceholderText("Ghost").className).toContain(
      "input-ghost",
    );
  });

  it("applies size classes", () => {
    render(<Input size="lg" placeholder="lg-sized" />);
    expect(screen.getByPlaceholderText("lg-sized").className).toContain(
      "input-lg",
    );
  });

  it("applies all size classes", () => {
    render(
      <div>
        <Input size="xs" placeholder="XSmall" />
        <Input size="sm" placeholder="Small" />
        <Input size="md" placeholder="Medium" />
        <Input size="lg" placeholder="Large" />
        <Input size="xl" placeholder="XLarge" />
      </div>,
    );
    expect(screen.getByPlaceholderText("XSmall").className).toContain(
      "input-xs",
    );
    expect(screen.getByPlaceholderText("Small").className).toContain(
      "input-sm",
    );
    expect(screen.getByPlaceholderText("Medium").className).toContain(
      "input-md",
    );
    expect(screen.getByPlaceholderText("Large").className).toContain(
      "input-lg",
    );
    expect(screen.getByPlaceholderText("XLarge").className).toContain(
      "input-xl",
    );
  });

  it("merges custom className", () => {
    render(<Input className="custom-class" placeholder="Custom" />);
    expect(screen.getByPlaceholderText("Custom").className).toContain(
      "custom-class",
    );
  });

  it("forwards native input props", () => {
    render(
      <Input
        placeholder="Native"
        type="email"
        required
        disabled
        minLength={3}
        maxLength={30}
        pattern="[A-Za-z]+"
        title="Only letters"
      />,
    );
    const input = screen.getByPlaceholderText("Native") as HTMLInputElement;
    expect(input.type).toBe("email");
    expect(input.required).toBe(true);
    expect(input.disabled).toBe(true);
    expect(input.minLength).toBe(3);
    expect(input.maxLength).toBe(30);
    expect(input.pattern).toBe("[A-Za-z]+");
    expect(input.title).toBe("Only letters");
  });

  it("renders without input class when plain is set", () => {
    render(<Input plain placeholder="Plain" />);
    expect(screen.getByPlaceholderText("Plain").className).not.toContain(
      "input",
    );
  });

  it("renders without color/size/ghost when plain is set", () => {
    render(
      <Input
        plain
        color="primary"
        size="lg"
        ghost
        placeholder="Plain with styles"
      />,
    );
    const input = screen.getByPlaceholderText("Plain with styles");
    expect(input.className).not.toContain("input");
    expect(input.className).not.toContain("input-primary");
    expect(input.className).not.toContain("input-lg");
    expect(input.className).not.toContain("input-ghost");
  });

  it("renders with icon children in label wrapper pattern", () => {
    render(
      <label className="input">
        <Search data-testid="search-icon" className="h-[1em] opacity-50" />
        <Input plain placeholder="Search" className="grow" />
      </label>,
    );
    expect(screen.getByTestId("search-icon")).toBeDefined();
    expect(screen.getByPlaceholderText("Search").className).not.toContain(
      "input",
    );
  });
});

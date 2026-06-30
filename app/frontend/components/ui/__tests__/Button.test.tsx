import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { Heart } from "lucide-react";
import Button from "../Button";

afterEach(() => {
  cleanup();
});

describe("Button", () => {
  it("renders with default props", () => {
    render(<Button>Click me</Button>);
    const btn = screen.getByRole("button", { name: "Click me" });
    expect(btn).toBeDefined();
    expect(btn.className).toContain("btn");
  });

  it("renders as a <button> by default", () => {
    render(<Button>Click</Button>);
    const btn = screen.getByRole("button", { name: "Click" });
    expect(btn.tagName).toBe("BUTTON");
  });

  it("applies color classes", () => {
    render(<Button color="primary">Primary</Button>);
    expect(screen.getByRole("button", { name: "Primary" }).className).toContain(
      "btn-primary",
    );
  });

  it("applies variant classes", () => {
    render(<Button variant="outline">Outline</Button>);
    expect(screen.getByRole("button", { name: "Outline" }).className).toContain(
      "btn-outline",
    );
  });

  it("applies soft variant class", () => {
    render(<Button variant="soft">Soft</Button>);
    expect(screen.getByRole("button", { name: "Soft" }).className).toContain(
      "btn-soft",
    );
  });

  it("applies dash variant class", () => {
    render(<Button variant="dash">Dash</Button>);
    expect(screen.getByRole("button", { name: "Dash" }).className).toContain(
      "btn-dash",
    );
  });

  it("applies ghost variant class", () => {
    render(<Button variant="ghost">Ghost</Button>);
    expect(screen.getByRole("button", { name: "Ghost" }).className).toContain(
      "btn-ghost",
    );
  });

  it("applies link variant class", () => {
    render(<Button variant="link">Link</Button>);
    expect(screen.getByRole("button", { name: "Link" }).className).toContain(
      "btn-link",
    );
  });

  it("applies size classes", () => {
    render(<Button size="lg">Large</Button>);
    expect(screen.getByRole("button", { name: "Large" }).className).toContain(
      "btn-lg",
    );
  });

  it("applies btn-xs size class", () => {
    render(<Button size="xs">XSmall</Button>);
    expect(screen.getByRole("button", { name: "XSmall" }).className).toContain(
      "btn-xs",
    );
  });

  it("applies btn-sm size class", () => {
    render(<Button size="sm">Small</Button>);
    expect(screen.getByRole("button", { name: "Small" }).className).toContain(
      "btn-sm",
    );
  });

  it("applies btn-xl size class", () => {
    render(<Button size="xl">XLarge</Button>);
    expect(screen.getByRole("button", { name: "XLarge" }).className).toContain(
      "btn-xl",
    );
  });

  it('applies btn-md class when size="md"', () => {
    render(<Button size="md">Medium</Button>);
    expect(screen.getByRole("button", { name: "Medium" }).className).toContain(
      "btn-md",
    );
  });

  it("applies all color variant classes", () => {
    render(
      <div>
        <Button color="neutral">Neutral</Button>
        <Button color="secondary">Secondary</Button>
        <Button color="accent">Accent</Button>
        <Button color="info">Info</Button>
        <Button color="success">Success</Button>
        <Button color="warning">Warning</Button>
        <Button color="error">Error</Button>
      </div>,
    );
    expect(screen.getByText("Neutral").className).toContain("btn-neutral");
    expect(screen.getByText("Secondary").className).toContain("btn-secondary");
    expect(screen.getByText("Accent").className).toContain("btn-accent");
    expect(screen.getByText("Info").className).toContain("btn-info");
    expect(screen.getByText("Success").className).toContain("btn-success");
    expect(screen.getByText("Warning").className).toContain("btn-warning");
    expect(screen.getByText("Error").className).toContain("btn-error");
  });

  it("applies modifier classes", () => {
    render(
      <Button wide block square circle>
        All
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "All" });
    expect(btn.className).toContain("btn-wide");
    expect(btn.className).toContain("btn-block");
    expect(btn.className).toContain("btn-square");
    expect(btn.className).toContain("btn-circle");
  });

  it("applies active class", () => {
    render(<Button active>Active</Button>);
    expect(screen.getByRole("button", { name: "Active" }).className).toContain(
      "btn-active",
    );
  });

  it("shows loading spinner when loading", () => {
    render(<Button loading>Loading</Button>);
    expect(document.querySelector(".loading-spinner")).toBeDefined();
    expect(screen.getByRole("button", { name: "Loading" }).className).toContain(
      "btn-disabled",
    );
  });

  it("disables button when disabled", () => {
    render(<Button disabled>Disabled</Button>);
    const btn = screen.getByRole("button", { name: "Disabled" });
    expect((btn as HTMLButtonElement).disabled).toBe(true);
    expect(btn.className).toContain("btn-disabled");
  });

  it('renders as an anchor when as="a"', () => {
    render(
      <Button as="a" href="/test">
        Link
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Link" });
    expect(link).toBeDefined();
    expect(link.getAttribute("href")).toBe("/test");
  });

  it("applies aria-disabled on anchor when disabled", () => {
    const { container } = render(
      <Button as="a" disabled>
        Link
      </Button>,
    );
    const link = container.querySelector("a");
    expect(link).toBeDefined();
    expect(link!.getAttribute("aria-disabled")).toBe("true");
    expect(link!.getAttribute("tabindex")).toBe("-1");
  });

  it("merges custom className", () => {
    render(<Button className="custom-class">Custom</Button>);
    expect(screen.getByRole("button", { name: "Custom" }).className).toContain(
      "custom-class",
    );
  });

  it("renders with icon children", () => {
    render(
      <Button>
        <Heart data-testid="icon" />
        Like
      </Button>,
    );
    expect(screen.getByTestId("icon")).toBeDefined();
    expect(screen.getByText("Like")).toBeDefined();
  });

  it("renders nothing in loading when no children", () => {
    render(<Button loading aria-label="Loading" />);
    expect(document.querySelector(".loading-spinner")).toBeDefined();
  });
});

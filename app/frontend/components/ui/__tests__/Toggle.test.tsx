import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { createRef } from "react";
import Toggle from "../Toggle";

afterEach(() => {
  cleanup();
});

describe("Toggle", () => {
  it("renders with default props", () => {
    render(<Toggle />);
    const toggle = screen.getByRole("checkbox");
    expect(toggle).toBeDefined();
    expect(toggle.className).toContain("toggle");
  });

  it("renders as an <input> element with type checkbox", () => {
    render(<Toggle />);
    const toggle = screen.getByRole("checkbox") as HTMLInputElement;
    expect(toggle.tagName).toBe("INPUT");
    expect(toggle.type).toBe("checkbox");
  });

  it("applies color classes", () => {
    render(
      <div>
        <Toggle color="neutral" data-testid="neutral" />
        <Toggle color="primary" data-testid="primary" />
        <Toggle color="secondary" data-testid="secondary" />
        <Toggle color="accent" data-testid="accent" />
        <Toggle color="info" data-testid="info" />
        <Toggle color="success" data-testid="success" />
        <Toggle color="warning" data-testid="warning" />
        <Toggle color="error" data-testid="error" />
      </div>,
    );
    expect(screen.getByTestId("neutral").className).toContain("toggle-neutral");
    expect(screen.getByTestId("primary").className).toContain("toggle-primary");
    expect(screen.getByTestId("secondary").className).toContain(
      "toggle-secondary",
    );
    expect(screen.getByTestId("accent").className).toContain("toggle-accent");
    expect(screen.getByTestId("info").className).toContain("toggle-info");
    expect(screen.getByTestId("success").className).toContain("toggle-success");
    expect(screen.getByTestId("warning").className).toContain("toggle-warning");
    expect(screen.getByTestId("error").className).toContain("toggle-error");
  });

  it("applies size classes", () => {
    render(
      <div>
        <Toggle size="xs" data-testid="xs" />
        <Toggle size="sm" data-testid="sm" />
        <Toggle size="md" data-testid="md" />
        <Toggle size="lg" data-testid="lg" />
        <Toggle size="xl" data-testid="xl" />
      </div>,
    );
    expect(screen.getByTestId("xs").className).toContain("toggle-xs");
    expect(screen.getByTestId("sm").className).toContain("toggle-sm");
    expect(screen.getByTestId("md").className).toContain("toggle-md");
    expect(screen.getByTestId("lg").className).toContain("toggle-lg");
    expect(screen.getByTestId("xl").className).toContain("toggle-xl");
  });

  it("renders checked when defaultChecked is set", () => {
    render(<Toggle defaultChecked />);
    const toggle = screen.getByRole("checkbox") as HTMLInputElement;
    expect(toggle.checked).toBe(true);
  });

  it("renders disabled state", () => {
    render(<Toggle disabled />);
    const toggle = screen.getByRole("checkbox") as HTMLInputElement;
    expect(toggle.disabled).toBe(true);
  });

  it("merges custom className", () => {
    render(<Toggle className="custom-class" />);
    expect(screen.getByRole("checkbox").className).toContain("custom-class");
  });

  it("forwards native input props", () => {
    render(
      <Toggle
        disabled
        defaultChecked
        data-testid="native"
        aria-label="Toggle switch"
      />,
    );
    const toggle = screen.getByTestId("native") as HTMLInputElement;
    expect(toggle.disabled).toBe(true);
    expect(toggle.checked).toBe(true);
    expect(toggle.getAttribute("aria-label")).toBe("Toggle switch");
  });

  it("renders without toggle class when plain is set", () => {
    render(<Toggle plain data-testid="plain" />);
    expect(screen.getByTestId("plain").className).not.toContain("toggle");
  });

  it("renders without color/size when plain is set", () => {
    render(
      <Toggle plain color="primary" size="lg" data-testid="plain-styled" />,
    );
    const toggle = screen.getByTestId("plain-styled");
    expect(toggle.className).not.toContain("toggle");
    expect(toggle.className).not.toContain("toggle-primary");
    expect(toggle.className).not.toContain("toggle-lg");
  });

  it("renders inside label wrapper with icons pattern", () => {
    render(
      <label className="toggle" data-testid="toggle-label">
        <Toggle plain data-testid="inner-toggle" />
        <svg aria-label="checked" data-testid="check-icon" />
        <svg aria-label="unchecked" data-testid="x-icon" />
      </label>,
    );
    const label = screen.getByTestId("toggle-label");
    expect(label.className).toContain("toggle");
    expect(screen.getByTestId("inner-toggle").className).not.toContain(
      "toggle",
    );
    expect(screen.getByTestId("check-icon")).toBeDefined();
    expect(screen.getByTestId("x-icon")).toBeDefined();
  });

  it("supports indeterminate via ref", () => {
    render(<Toggle data-testid="indet" />);
    const toggle = screen.getByTestId("indet") as HTMLInputElement;
    toggle.indeterminate = true;
    expect(toggle.indeterminate).toBe(true);
  });

  it("forwards ref to the input element", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Toggle ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current?.tagName).toBe("INPUT");
  });
});

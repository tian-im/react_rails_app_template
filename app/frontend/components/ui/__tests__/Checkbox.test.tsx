import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { createRef } from "react";
import Checkbox from "../Checkbox";

afterEach(() => {
  cleanup();
});

describe("Checkbox", () => {
  it("renders with default props", () => {
    render(<Checkbox />);
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toBeDefined();
    expect(checkbox.className).toContain("checkbox");
  });

  it("renders as an <input> element with type checkbox", () => {
    render(<Checkbox />);
    const checkbox = screen.getByRole("checkbox") as HTMLInputElement;
    expect(checkbox.tagName).toBe("INPUT");
    expect(checkbox.type).toBe("checkbox");
  });

  it("applies color classes", () => {
    render(
      <div>
        <Checkbox color="neutral" data-testid="neutral" />
        <Checkbox color="primary" data-testid="primary" />
        <Checkbox color="secondary" data-testid="secondary" />
        <Checkbox color="accent" data-testid="accent" />
        <Checkbox color="info" data-testid="info" />
        <Checkbox color="success" data-testid="success" />
        <Checkbox color="warning" data-testid="warning" />
        <Checkbox color="error" data-testid="error" />
      </div>,
    );
    expect(screen.getByTestId("neutral").className).toContain(
      "checkbox-neutral",
    );
    expect(screen.getByTestId("primary").className).toContain(
      "checkbox-primary",
    );
    expect(screen.getByTestId("secondary").className).toContain(
      "checkbox-secondary",
    );
    expect(screen.getByTestId("accent").className).toContain("checkbox-accent");
    expect(screen.getByTestId("info").className).toContain("checkbox-info");
    expect(screen.getByTestId("success").className).toContain(
      "checkbox-success",
    );
    expect(screen.getByTestId("warning").className).toContain(
      "checkbox-warning",
    );
    expect(screen.getByTestId("error").className).toContain("checkbox-error");
  });

  it("applies size classes", () => {
    render(
      <div>
        <Checkbox size="xs" data-testid="xs" />
        <Checkbox size="sm" data-testid="sm" />
        <Checkbox size="md" data-testid="md" />
        <Checkbox size="lg" data-testid="lg" />
        <Checkbox size="xl" data-testid="xl" />
      </div>,
    );
    expect(screen.getByTestId("xs").className).toContain("checkbox-xs");
    expect(screen.getByTestId("sm").className).toContain("checkbox-sm");
    expect(screen.getByTestId("md").className).toContain("checkbox-md");
    expect(screen.getByTestId("lg").className).toContain("checkbox-lg");
    expect(screen.getByTestId("xl").className).toContain("checkbox-xl");
  });

  it("renders checked when defaultChecked is set", () => {
    render(<Checkbox defaultChecked />);
    const checkbox = screen.getByRole("checkbox") as HTMLInputElement;
    expect(checkbox.checked).toBe(true);
  });

  it("renders disabled state", () => {
    render(<Checkbox disabled />);
    const checkbox = screen.getByRole("checkbox") as HTMLInputElement;
    expect(checkbox.disabled).toBe(true);
  });

  it("merges custom className", () => {
    render(<Checkbox className="custom-class" />);
    expect(screen.getByRole("checkbox").className).toContain("custom-class");
  });

  it("forwards native input props", () => {
    render(
      <Checkbox
        disabled
        defaultChecked
        data-testid="native"
        aria-label="Checkbox"
      />,
    );
    const checkbox = screen.getByTestId("native") as HTMLInputElement;
    expect(checkbox.disabled).toBe(true);
    expect(checkbox.checked).toBe(true);
    expect(checkbox.getAttribute("aria-label")).toBe("Checkbox");
  });

  it("supports indeterminate via ref", () => {
    render(<Checkbox data-testid="indet" />);
    const checkbox = screen.getByTestId("indet") as HTMLInputElement;
    checkbox.indeterminate = true;
    expect(checkbox.indeterminate).toBe(true);
  });

  it("forwards ref to the input element", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Checkbox ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current?.tagName).toBe("INPUT");
  });
});

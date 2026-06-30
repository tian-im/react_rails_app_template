import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { createRef } from "react";
import Radio from "../Radio";

afterEach(() => {
  cleanup();
});

describe("Radio", () => {
  it("renders with default props", () => {
    render(<Radio />);
    const radio = screen.getByRole("radio");
    expect(radio).toBeDefined();
    expect(radio.className).toContain("radio");
  });

  it("renders as an <input> element with type radio", () => {
    render(<Radio />);
    const radio = screen.getByRole("radio") as HTMLInputElement;
    expect(radio.tagName).toBe("INPUT");
    expect(radio.type).toBe("radio");
  });

  it("applies color classes", () => {
    render(
      <div>
        <Radio color="neutral" data-testid="neutral" />
        <Radio color="primary" data-testid="primary" />
        <Radio color="secondary" data-testid="secondary" />
        <Radio color="accent" data-testid="accent" />
        <Radio color="info" data-testid="info" />
        <Radio color="success" data-testid="success" />
        <Radio color="warning" data-testid="warning" />
        <Radio color="error" data-testid="error" />
      </div>,
    );
    expect(screen.getByTestId("neutral").className).toContain("radio-neutral");
    expect(screen.getByTestId("primary").className).toContain("radio-primary");
    expect(screen.getByTestId("secondary").className).toContain(
      "radio-secondary",
    );
    expect(screen.getByTestId("accent").className).toContain("radio-accent");
    expect(screen.getByTestId("info").className).toContain("radio-info");
    expect(screen.getByTestId("success").className).toContain("radio-success");
    expect(screen.getByTestId("warning").className).toContain("radio-warning");
    expect(screen.getByTestId("error").className).toContain("radio-error");
  });

  it("applies size classes", () => {
    render(
      <div>
        <Radio size="xs" data-testid="xs" />
        <Radio size="sm" data-testid="sm" />
        <Radio size="md" data-testid="md" />
        <Radio size="lg" data-testid="lg" />
        <Radio size="xl" data-testid="xl" />
      </div>,
    );
    expect(screen.getByTestId("xs").className).toContain("radio-xs");
    expect(screen.getByTestId("sm").className).toContain("radio-sm");
    expect(screen.getByTestId("md").className).toContain("radio-md");
    expect(screen.getByTestId("lg").className).toContain("radio-lg");
    expect(screen.getByTestId("xl").className).toContain("radio-xl");
  });

  it("renders checked when defaultChecked is set", () => {
    render(<Radio defaultChecked />);
    const radio = screen.getByRole("radio") as HTMLInputElement;
    expect(radio.checked).toBe(true);
  });

  it("renders disabled state", () => {
    render(<Radio disabled />);
    const radio = screen.getByRole("radio") as HTMLInputElement;
    expect(radio.disabled).toBe(true);
  });

  it("merges custom className", () => {
    render(<Radio className="custom-class" />);
    expect(screen.getByRole("radio").className).toContain("custom-class");
  });

  it("forwards native input props", () => {
    render(
      <Radio disabled defaultChecked data-testid="native" aria-label="Radio" />,
    );
    const radio = screen.getByTestId("native") as HTMLInputElement;
    expect(radio.disabled).toBe(true);
    expect(radio.checked).toBe(true);
    expect(radio.getAttribute("aria-label")).toBe("Radio");
  });

  it("forwards ref to the input element", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Radio ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current?.tagName).toBe("INPUT");
  });
});

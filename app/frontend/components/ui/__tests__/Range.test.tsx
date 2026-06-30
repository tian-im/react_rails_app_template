import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { createRef } from "react";
import Range from "../Range";

afterEach(() => {
  cleanup();
});

describe("Range", () => {
  it("renders with default props", () => {
    render(<Range />);
    const range = screen.getByRole("slider");
    expect(range).toBeDefined();
    expect(range.className).toContain("range");
  });

  it("renders as an <input> element with type range", () => {
    render(<Range />);
    const range = screen.getByRole("slider") as HTMLInputElement;
    expect(range.tagName).toBe("INPUT");
    expect(range.type).toBe("range");
  });

  it("applies color classes", () => {
    render(
      <div>
        <Range color="neutral" data-testid="neutral" />
        <Range color="primary" data-testid="primary" />
        <Range color="secondary" data-testid="secondary" />
        <Range color="accent" data-testid="accent" />
        <Range color="info" data-testid="info" />
        <Range color="success" data-testid="success" />
        <Range color="warning" data-testid="warning" />
        <Range color="error" data-testid="error" />
      </div>,
    );
    expect(screen.getByTestId("neutral").className).toContain("range-neutral");
    expect(screen.getByTestId("primary").className).toContain("range-primary");
    expect(screen.getByTestId("secondary").className).toContain(
      "range-secondary",
    );
    expect(screen.getByTestId("accent").className).toContain("range-accent");
    expect(screen.getByTestId("info").className).toContain("range-info");
    expect(screen.getByTestId("success").className).toContain("range-success");
    expect(screen.getByTestId("warning").className).toContain("range-warning");
    expect(screen.getByTestId("error").className).toContain("range-error");
  });

  it("applies size classes", () => {
    render(
      <div>
        <Range size="xs" data-testid="xs" />
        <Range size="sm" data-testid="sm" />
        <Range size="md" data-testid="md" />
        <Range size="lg" data-testid="lg" />
        <Range size="xl" data-testid="xl" />
      </div>,
    );
    expect(screen.getByTestId("xs").className).toContain("range-xs");
    expect(screen.getByTestId("sm").className).toContain("range-sm");
    expect(screen.getByTestId("md").className).toContain("range-md");
    expect(screen.getByTestId("lg").className).toContain("range-lg");
    expect(screen.getByTestId("xl").className).toContain("range-xl");
  });

  it("applies vertical class", () => {
    render(<Range vertical data-testid="vertical" />);
    expect(screen.getByTestId("vertical").className).toContain(
      "range-vertical",
    );
  });

  it("renders vertical slider", () => {
    render(<Range vertical />);
    const range = screen.getByRole("slider");
    expect(range.className).toContain("range-vertical");
  });

  it("forwards native input props", () => {
    render(
      <Range
        min={0}
        max={100}
        step={10}
        value={50}
        disabled
        data-testid="native"
        aria-label="Volume slider"
      />,
    );
    const range = screen.getByTestId("native") as HTMLInputElement;
    expect(range.min).toBe("0");
    expect(range.max).toBe("100");
    expect(range.step).toBe("10");
    expect(range.value).toBe("50");
    expect(range.disabled).toBe(true);
    expect(range.getAttribute("aria-label")).toBe("Volume slider");
  });

  it("merges custom className", () => {
    render(<Range className="custom-class" />);
    expect(screen.getByRole("slider").className).toContain("custom-class");
  });

  it("forwards ref to the input element", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Range ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current?.tagName).toBe("INPUT");
  });
});

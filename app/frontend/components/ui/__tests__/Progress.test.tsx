import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { createRef } from "react";
import Progress from "../Progress";

afterEach(() => {
  cleanup();
});

describe("Progress", () => {
  it("renders with default props", () => {
    render(<Progress />);
    const progress = screen.getByRole("progressbar");
    expect(progress).toBeDefined();
    expect(progress.className).toContain("progress");
  });

  it("renders as a <progress> element", () => {
    render(<Progress />);
    const progress = screen.getByRole("progressbar");
    expect(progress.tagName).toBe("PROGRESS");
  });

  it("applies color classes", () => {
    render(
      <div>
        <Progress color="neutral" data-testid="neutral" />
        <Progress color="primary" data-testid="primary" />
        <Progress color="secondary" data-testid="secondary" />
        <Progress color="accent" data-testid="accent" />
        <Progress color="info" data-testid="info" />
        <Progress color="success" data-testid="success" />
        <Progress color="warning" data-testid="warning" />
        <Progress color="error" data-testid="error" />
      </div>,
    );
    expect(screen.getByTestId("neutral").className).toContain(
      "progress-neutral",
    );
    expect(screen.getByTestId("primary").className).toContain(
      "progress-primary",
    );
    expect(screen.getByTestId("secondary").className).toContain(
      "progress-secondary",
    );
    expect(screen.getByTestId("accent").className).toContain("progress-accent");
    expect(screen.getByTestId("info").className).toContain("progress-info");
    expect(screen.getByTestId("success").className).toContain(
      "progress-success",
    );
    expect(screen.getByTestId("warning").className).toContain(
      "progress-warning",
    );
    expect(screen.getByTestId("error").className).toContain("progress-error");
  });

  it("forwards value and max attributes", () => {
    render(<Progress value={50} max={100} data-testid="val" />);
    const progress = screen.getByTestId("val") as HTMLProgressElement;
    expect(progress.value).toBe(50);
    expect(progress.max).toBe(100);
  });

  it("renders without value for indeterminate state", () => {
    render(<Progress data-testid="indet" />);
    const progress = screen.getByTestId("indet");
    expect(progress.hasAttribute("value")).toBe(false);
  });

  it("merges custom className", () => {
    render(<Progress className="w-56" />);
    expect(screen.getByRole("progressbar").className).toContain("w-56");
  });

  it("forwards native progress props", () => {
    render(
      <Progress
        value={75}
        max={100}
        data-testid="native"
        aria-label="Loading progress"
      />,
    );
    const progress = screen.getByTestId("native") as HTMLProgressElement;
    expect(progress.value).toBe(75);
    expect(progress.max).toBe(100);
    expect(progress.getAttribute("aria-label")).toBe("Loading progress");
  });

  it("forwards ref to the progress element", () => {
    const ref = createRef<HTMLProgressElement>();
    render(<Progress ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLProgressElement);
    expect(ref.current?.tagName).toBe("PROGRESS");
  });
});

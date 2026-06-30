import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Status from "../Status";

afterEach(() => {
  cleanup();
});

describe("Status", () => {
  it("renders with default props", () => {
    render(<Status data-testid="status" />);
    const el = screen.getByTestId("status");
    expect(el).toBeDefined();
    expect(el.className).toContain("status");
  });

  it("renders as a <span> element", () => {
    render(<Status data-testid="status" />);
    expect(screen.getByTestId("status").tagName).toBe("SPAN");
  });

  it("applies all color classes", () => {
    render(
      <div>
        <Status color="neutral" data-testid="neutral" />
        <Status color="primary" data-testid="primary" />
        <Status color="secondary" data-testid="secondary" />
        <Status color="accent" data-testid="accent" />
        <Status color="info" data-testid="info" />
        <Status color="success" data-testid="success" />
        <Status color="warning" data-testid="warning" />
        <Status color="error" data-testid="error" />
      </div>,
    );
    expect(screen.getByTestId("neutral").className).toContain("status-neutral");
    expect(screen.getByTestId("primary").className).toContain("status-primary");
    expect(screen.getByTestId("secondary").className).toContain(
      "status-secondary",
    );
    expect(screen.getByTestId("accent").className).toContain("status-accent");
    expect(screen.getByTestId("info").className).toContain("status-info");
    expect(screen.getByTestId("success").className).toContain("status-success");
    expect(screen.getByTestId("warning").className).toContain("status-warning");
    expect(screen.getByTestId("error").className).toContain("status-error");
  });

  it("applies all size classes", () => {
    render(
      <div>
        <Status size="xs" data-testid="xs" />
        <Status size="sm" data-testid="sm" />
        <Status size="md" data-testid="md" />
        <Status size="lg" data-testid="lg" />
        <Status size="xl" data-testid="xl" />
      </div>,
    );
    expect(screen.getByTestId("xs").className).toContain("status-xs");
    expect(screen.getByTestId("sm").className).toContain("status-sm");
    expect(screen.getByTestId("md").className).toContain("status-md");
    expect(screen.getByTestId("lg").className).toContain("status-lg");
    expect(screen.getByTestId("xl").className).toContain("status-xl");
  });

  it("applies color and size together", () => {
    render(<Status color="primary" size="lg" data-testid="combined" />);
    const el = screen.getByTestId("combined");
    expect(el.className).toContain("status");
    expect(el.className).toContain("status-primary");
    expect(el.className).toContain("status-lg");
  });

  it("merges custom className", () => {
    render(<Status className="animate-ping" data-testid="styled" />);
    expect(screen.getByTestId("styled").className).toContain("animate-ping");
  });

  it("forwards native span props", () => {
    render(<Status data-testid="native" aria-label="status" />);
    expect(screen.getByTestId("native").getAttribute("aria-label")).toBe(
      "status",
    );
  });
});

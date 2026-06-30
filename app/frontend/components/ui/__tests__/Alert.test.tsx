import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Alert from "../Alert";

afterEach(() => {
  cleanup();
});

describe("Alert", () => {
  it('renders as a <div> with role="alert" and alert class', () => {
    render(<Alert data-testid="alert" />);
    const el = screen.getByTestId("alert");
    expect(el.tagName).toBe("DIV");
    expect(el.getAttribute("role")).toBe("alert");
    expect(el.className).toContain("alert");
  });

  it("applies color classes", () => {
    render(
      <div>
        <Alert color="info" data-testid="info" />
        <Alert color="success" data-testid="success" />
        <Alert color="warning" data-testid="warning" />
        <Alert color="error" data-testid="error" />
      </div>,
    );
    expect(screen.getByTestId("info").className).toContain("alert-info");
    expect(screen.getByTestId("success").className).toContain("alert-success");
    expect(screen.getByTestId("warning").className).toContain("alert-warning");
    expect(screen.getByTestId("error").className).toContain("alert-error");
  });

  it("applies variant classes", () => {
    render(
      <div>
        <Alert variant="outline" data-testid="outline" />
        <Alert variant="dash" data-testid="dash" />
        <Alert variant="soft" data-testid="soft" />
      </div>,
    );
    expect(screen.getByTestId("outline").className).toContain("alert-outline");
    expect(screen.getByTestId("dash").className).toContain("alert-dash");
    expect(screen.getByTestId("soft").className).toContain("alert-soft");
  });

  it("applies vertical class", () => {
    render(<Alert vertical data-testid="v" />);
    expect(screen.getByTestId("v").className).toContain("alert-vertical");
  });

  it("applies horizontal class", () => {
    render(<Alert horizontal data-testid="h" />);
    expect(screen.getByTestId("h").className).toContain("alert-horizontal");
  });

  it("applies color, variant, and vertical together", () => {
    render(
      <Alert color="info" variant="soft" vertical data-testid="combined" />,
    );
    const el = screen.getByTestId("combined");
    expect(el.className).toContain("alert-info");
    expect(el.className).toContain("alert-soft");
    expect(el.className).toContain("alert-vertical");
  });

  it("renders children", () => {
    render(
      <Alert>
        <span data-testid="child">message</span>
      </Alert>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("merges custom className", () => {
    render(<Alert className="w-full" data-testid="styled" />);
    expect(screen.getByTestId("styled").className).toContain("w-full");
  });

  it("forwards native div props", () => {
    render(<Alert data-testid="native" aria-label="Alert notification" />);
    expect(screen.getByTestId("native").getAttribute("aria-label")).toBe(
      "Alert notification",
    );
  });
});

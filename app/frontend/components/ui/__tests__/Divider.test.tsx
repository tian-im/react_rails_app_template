import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Divider from "../Divider";

afterEach(() => {
  cleanup();
});

describe("Divider", () => {
  it("renders with default props", () => {
    render(<Divider data-testid="divider" />);
    const el = screen.getByTestId("divider");
    expect(el).toBeDefined();
    expect(el.className).toContain("divider");
  });

  it("renders as a <div> element", () => {
    render(<Divider data-testid="divider" />);
    expect(screen.getByTestId("divider").tagName).toBe("DIV");
  });

  it("renders children", () => {
    render(<Divider>OR</Divider>);
    expect(screen.getByText("OR")).toBeDefined();
  });

  it("applies all color classes", () => {
    render(
      <div>
        <Divider color="neutral" data-testid="neutral" />
        <Divider color="primary" data-testid="primary" />
        <Divider color="secondary" data-testid="secondary" />
        <Divider color="accent" data-testid="accent" />
        <Divider color="info" data-testid="info" />
        <Divider color="success" data-testid="success" />
        <Divider color="warning" data-testid="warning" />
        <Divider color="error" data-testid="error" />
      </div>,
    );
    expect(screen.getByTestId("neutral").className).toContain(
      "divider-neutral",
    );
    expect(screen.getByTestId("primary").className).toContain(
      "divider-primary",
    );
    expect(screen.getByTestId("secondary").className).toContain(
      "divider-secondary",
    );
    expect(screen.getByTestId("accent").className).toContain("divider-accent");
    expect(screen.getByTestId("info").className).toContain("divider-info");
    expect(screen.getByTestId("success").className).toContain(
      "divider-success",
    );
    expect(screen.getByTestId("warning").className).toContain(
      "divider-warning",
    );
    expect(screen.getByTestId("error").className).toContain("divider-error");
  });

  it("applies horizontal class", () => {
    render(<Divider horizontal data-testid="h" />);
    expect(screen.getByTestId("h").className).toContain("divider-horizontal");
  });

  it("applies placement classes", () => {
    render(
      <div>
        <Divider placement="start" data-testid="start" />
        <Divider placement="end" data-testid="end" />
      </div>,
    );
    expect(screen.getByTestId("start").className).toContain("divider-start");
    expect(screen.getByTestId("end").className).toContain("divider-end");
  });

  it("applies color, horizontal, and placement together", () => {
    render(
      <Divider
        color="primary"
        horizontal
        placement="start"
        data-testid="combined"
      />,
    );
    const el = screen.getByTestId("combined");
    expect(el.className).toContain("divider");
    expect(el.className).toContain("divider-primary");
    expect(el.className).toContain("divider-horizontal");
    expect(el.className).toContain("divider-start");
  });

  it("merges custom className", () => {
    render(<Divider className="my-4" data-testid="styled" />);
    expect(screen.getByTestId("styled").className).toContain("my-4");
  });

  it("forwards native div props", () => {
    render(<Divider data-testid="native" aria-label="Divider" />);
    expect(screen.getByTestId("native").getAttribute("aria-label")).toBe(
      "Divider",
    );
  });
});

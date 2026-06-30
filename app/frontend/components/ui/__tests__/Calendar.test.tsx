import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Calendar from "../Calendar";

afterEach(() => {
  cleanup();
});

describe("Calendar", () => {
  it("renders a div with default styling", () => {
    render(<Calendar data-testid="cal" />);
    const el = screen.getByTestId("cal");
    expect(el.tagName).toBe("DIV");
  });

  it("applies cally class for cally variant", () => {
    render(<Calendar data-testid="cal" variant="cally" />);
    expect(screen.getByTestId("cal").className).toContain("cally");
  });

  it("applies react-day-picker class for react-day-picker variant", () => {
    render(<Calendar data-testid="cal" variant="react-day-picker" />);
    expect(screen.getByTestId("cal").className).toContain("react-day-picker");
  });

  it("applies vc class for vc variant", () => {
    render(<Calendar data-testid="cal" variant="vc" />);
    expect(screen.getByTestId("cal").className).toContain("vc");
  });

  it("merges custom className", () => {
    render(
      <Calendar data-testid="cal" className="bg-base-100 border rounded-box" />,
    );
    expect(screen.getByTestId("cal").className).toContain("bg-base-100");
    expect(screen.getByTestId("cal").className).toContain("rounded-box");
  });

  it("renders children", () => {
    render(
      <Calendar data-testid="cal">
        <span data-testid="child">content</span>
      </Calendar>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });
});

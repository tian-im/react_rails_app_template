import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Filter from "../Filter";

afterEach(() => {
  cleanup();
});

describe("Filter", () => {
  it("renders with default props", () => {
    render(<Filter data-testid="filter" />);
    const el = screen.getByTestId("filter");
    expect(el).toBeDefined();
    expect(el.className).toContain("filter");
  });

  it("renders as a <form> element by default", () => {
    render(<Filter data-testid="filter" />);
    expect(screen.getByTestId("filter").tagName).toBe("FORM");
  });

  it('renders as a <div> when as="div"', () => {
    render(<Filter as="div" data-testid="filter" />);
    expect(screen.getByTestId("filter").tagName).toBe("DIV");
  });

  it("renders children", () => {
    render(
      <Filter>
        <input type="radio" data-testid="child" />
      </Filter>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("merges custom className", () => {
    render(<Filter className="mb-4" data-testid="styled" />);
    expect(screen.getByTestId("styled").className).toContain("mb-4");
  });

  it("forwards native form props", () => {
    render(
      <Filter
        data-testid="native"
        aria-label="Framework filter"
        id="filter-form"
      />,
    );
    const el = screen.getByTestId("native");
    expect(el.getAttribute("aria-label")).toBe("Framework filter");
    expect(el.getAttribute("id")).toBe("filter-form");
  });
});

describe("Filter.Reset", () => {
  it("renders a button with filter-reset class", () => {
    render(<Filter.Reset data-testid="reset">Reset</Filter.Reset>);
    const el = screen.getByTestId("reset");
    expect(el.tagName).toBe("BUTTON");
    expect(el.className).toContain("filter-reset");
    expect(el.textContent).toBe("Reset");
  });

  it("merges custom className", () => {
    render(
      <Filter.Reset className="custom" data-testid="reset">
        Reset
      </Filter.Reset>,
    );
    expect(screen.getByTestId("reset").className).toContain("custom");
  });
});

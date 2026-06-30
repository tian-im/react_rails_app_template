import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import RadialProgress from "../RadialProgress";

afterEach(() => {
  cleanup();
});

describe("RadialProgress", () => {
  it("renders with required value prop", () => {
    render(<RadialProgress value={70} data-testid="rp" />);
    const el = screen.getByTestId("rp");
    expect(el).toBeDefined();
    expect(el.className).toContain("radial-progress");
  });

  it("renders as a <div> element", () => {
    render(<RadialProgress value={70} data-testid="rp" />);
    expect(screen.getByTestId("rp").tagName).toBe("DIV");
  });

  it("has progressbar role and aria-valuenow", () => {
    render(<RadialProgress value={70} data-testid="rp" />);
    const el = screen.getByTestId("rp");
    expect(el.getAttribute("role")).toBe("progressbar");
    expect(el.getAttribute("aria-valuenow")).toBe("70");
  });

  it("sets the --value CSS variable", () => {
    render(<RadialProgress value={70} data-testid="rp" />);
    const el = screen.getByTestId("rp");
    expect(el.style.getPropertyValue("--value")).toBe("70");
  });

  it("sets the --size CSS variable", () => {
    render(<RadialProgress value={70} size="12rem" data-testid="rp" />);
    const el = screen.getByTestId("rp");
    expect(el.style.getPropertyValue("--size")).toBe("12rem");
  });

  it("sets the --thickness CSS variable", () => {
    render(<RadialProgress value={70} thickness="2px" data-testid="rp" />);
    const el = screen.getByTestId("rp");
    expect(el.style.getPropertyValue("--thickness")).toBe("2px");
  });

  it("renders children", () => {
    render(<RadialProgress value={70}>Progress</RadialProgress>);
    expect(screen.getByText("Progress")).toBeDefined();
  });

  it("defaults to showing value% text", () => {
    render(<RadialProgress value={70} />);
    expect(screen.getByText("70%")).toBeDefined();
  });

  it("merges custom className", () => {
    render(
      <RadialProgress
        value={70}
        className="text-primary"
        data-testid="styled"
      />,
    );
    expect(screen.getByTestId("styled").className).toContain("text-primary");
  });

  it("forwards native div props", () => {
    render(
      <RadialProgress value={70} data-testid="native" aria-label="Progress" />,
    );
    expect(screen.getByTestId("native").getAttribute("aria-label")).toBe(
      "Progress",
    );
  });
});

import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Swap from "../Swap";

afterEach(() => {
  cleanup();
});

describe("Swap", () => {
  it("renders as a <label> with swap class", () => {
    render(<Swap data-testid="swap" />);
    const el = screen.getByTestId("swap");
    expect(el.tagName).toBe("LABEL");
    expect(el.className).toContain("swap");
  });

  it("applies rotate class", () => {
    render(<Swap rotate data-testid="swap" />);
    expect(screen.getByTestId("swap").className).toContain("swap-rotate");
  });

  it("applies flip class", () => {
    render(<Swap flip data-testid="swap" />);
    expect(screen.getByTestId("swap").className).toContain("swap-flip");
  });

  it("applies active class", () => {
    render(<Swap active data-testid="swap" />);
    expect(screen.getByTestId("swap").className).toContain("swap-active");
  });

  it("renders children", () => {
    render(
      <Swap>
        <input type="checkbox" data-testid="child" />
      </Swap>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("merges custom className", () => {
    render(<Swap className="text-6xl" data-testid="styled" />);
    expect(screen.getByTestId("styled").className).toContain("text-6xl");
  });

  it("forwards native label props", () => {
    render(<Swap data-testid="native" id="theme-swap" />);
    expect(screen.getByTestId("native").getAttribute("id")).toBe("theme-swap");
  });
});

describe("Swap.On", () => {
  it("renders as a <div> with swap-on class", () => {
    render(<Swap.On data-testid="on">ON</Swap.On>);
    const el = screen.getByTestId("on");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("swap-on");
    expect(el.textContent).toBe("ON");
  });

  it("merges className", () => {
    render(<Swap.On className="fill-current" data-testid="on" />);
    expect(screen.getByTestId("on").className).toContain("fill-current");
  });
});

describe("Swap.Off", () => {
  it("renders as a <div> with swap-off class", () => {
    render(<Swap.Off data-testid="off">OFF</Swap.Off>);
    const el = screen.getByTestId("off");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("swap-off");
    expect(el.textContent).toBe("OFF");
  });
});

describe("Swap.Indeterminate", () => {
  it("renders as a <div> with swap-indeterminate class", () => {
    render(<Swap.Indeterminate data-testid="indet">Maybe</Swap.Indeterminate>);
    const el = screen.getByTestId("indet");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("swap-indeterminate");
    expect(el.textContent).toBe("Maybe");
  });
});

import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Hover3D from "../Hover3D";

afterEach(() => {
  cleanup();
});

describe("Hover3D", () => {
  it("renders a div with hover-3d class", () => {
    render(<Hover3D data-testid="h3d">content</Hover3D>);
    const el = screen.getByTestId("h3d");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("hover-3d");
  });

  it("renders children as the first child", () => {
    render(
      <Hover3D data-testid="h3d">
        <span data-testid="child">content</span>
      </Hover3D>,
    );
    const el = screen.getByTestId("h3d");
    expect(el.children[0]).toBe(screen.getByTestId("child"));
  });

  it("renders 8 empty divs after children", () => {
    render(
      <Hover3D data-testid="h3d">
        <span>content</span>
      </Hover3D>,
    );
    const el = screen.getByTestId("h3d");
    expect(el.children).toHaveLength(9);
    for (let i = 1; i < 9; i++) {
      expect(el.children[i].tagName).toBe("DIV");
      expect(el.children[i].innerHTML).toBe("");
    }
  });

  it("merges custom className", () => {
    render(
      <Hover3D data-testid="h3d" className="my-12">
        content
      </Hover3D>,
    );
    expect(screen.getByTestId("h3d").className).toContain("my-12");
  });

  it("forwards additional props", () => {
    render(<Hover3D data-testid="h3d">content</Hover3D>);
    expect(screen.getByTestId("h3d")).toBeDefined();
  });
});

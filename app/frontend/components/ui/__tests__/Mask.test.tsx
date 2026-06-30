import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Mask from "../Mask";

afterEach(() => {
  cleanup();
});

describe("Mask", () => {
  it("renders with required variant prop", () => {
    render(
      <Mask variant="squircle" data-testid="mask" className="w-40 h-40" />,
    );
    const el = screen.getByTestId("mask");
    expect(el).toBeDefined();
    expect(el.className).toContain("mask");
    expect(el.className).toContain("mask-squircle");
  });

  it("renders as an <img> element by default", () => {
    render(<Mask variant="circle" data-testid="mask" />);
    expect(screen.getByTestId("mask").tagName).toBe("IMG");
  });

  it('renders as a <div> when as="div"', () => {
    render(<Mask variant="heart" as="div" data-testid="mask" />);
    expect(screen.getByTestId("mask").tagName).toBe("DIV");
  });

  it("applies variant classes", () => {
    render(
      <div>
        <Mask variant="squircle" as="div" data-testid="squircle" />
        <Mask variant="hexagon" as="div" data-testid="hexagon" />
        <Mask variant="star" as="div" data-testid="star" />
      </div>,
    );
    expect(screen.getByTestId("squircle").className).toContain("mask-squircle");
    expect(screen.getByTestId("hexagon").className).toContain("mask-hexagon");
    expect(screen.getByTestId("star").className).toContain("mask-star");
  });

  it("applies half classes", () => {
    render(
      <div>
        <Mask variant="star" half={1} as="div" data-testid="half1" />
        <Mask variant="star" half={2} as="div" data-testid="half2" />
      </div>,
    );
    expect(screen.getByTestId("half1").className).toContain("mask-half-1");
    expect(screen.getByTestId("half2").className).toContain("mask-half-2");
  });

  it("applies variant and half together", () => {
    render(<Mask variant="star-2" half={1} as="div" data-testid="combined" />);
    const el = screen.getByTestId("combined");
    expect(el.className).toContain("mask");
    expect(el.className).toContain("mask-star-2");
    expect(el.className).toContain("mask-half-1");
  });

  it("merges custom className", () => {
    render(
      <Mask
        variant="circle"
        as="div"
        className="w-40 h-40 bg-primary"
        data-testid="styled"
      />,
    );
    const el = screen.getByTestId("styled");
    expect(el.className).toContain("w-40");
    expect(el.className).toContain("bg-primary");
  });

  it("forwards native img props", () => {
    render(
      <Mask
        variant="squircle"
        src="https://example.com/photo.jpg"
        alt="Photo"
        data-testid="img"
      />,
    );
    const el = screen.getByTestId("img") as HTMLImageElement;
    expect(el.src).toContain("example.com/photo.jpg");
    expect(el.alt).toBe("Photo");
  });
});

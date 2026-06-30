import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { createRef } from "react";
import Rating from "../Rating";

afterEach(() => {
  cleanup();
});

describe("Rating", () => {
  it("renders with default props", () => {
    render(<Rating data-testid="rating" />);
    const rating = screen.getByTestId("rating");
    expect(rating).toBeDefined();
    expect(rating.className).toContain("rating");
  });

  it("renders as a <div> element", () => {
    render(<Rating data-testid="rating" />);
    expect(screen.getByTestId("rating").tagName).toBe("DIV");
  });

  it("renders children", () => {
    render(
      <Rating>
        <input type="radio" data-testid="child" />
      </Rating>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("applies size classes", () => {
    render(
      <div>
        <Rating size="xs" data-testid="xs" />
        <Rating size="sm" data-testid="sm" />
        <Rating size="md" data-testid="md" />
        <Rating size="lg" data-testid="lg" />
        <Rating size="xl" data-testid="xl" />
      </div>,
    );
    expect(screen.getByTestId("xs").className).toContain("rating-xs");
    expect(screen.getByTestId("sm").className).toContain("rating-sm");
    expect(screen.getByTestId("md").className).toContain("rating-md");
    expect(screen.getByTestId("lg").className).toContain("rating-lg");
    expect(screen.getByTestId("xl").className).toContain("rating-xl");
  });

  it("applies rating-half class", () => {
    render(<Rating ratingHalf data-testid="half" />);
    expect(screen.getByTestId("half").className).toContain("rating-half");
  });

  it("merges custom className", () => {
    render(<Rating className="custom-class" data-testid="custom" />);
    expect(screen.getByTestId("custom").className).toContain("custom-class");
  });

  it("forwards native div props", () => {
    render(<Rating aria-label="Rating group" data-testid="native" />);
    expect(screen.getByTestId("native").getAttribute("aria-label")).toBe(
      "Rating group",
    );
  });

  it("forwards ref to the div element", () => {
    const ref = createRef<HTMLDivElement>();
    render(<Rating ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.tagName).toBe("DIV");
  });
});

describe("Rating.Item", () => {
  it("renders as an <input> element with type radio", () => {
    render(<Rating.Item />);
    const item = screen.getByRole("radio");
    expect(item.tagName).toBe("INPUT");
    expect((item as HTMLInputElement).type).toBe("radio");
  });

  it("renders with default star mask", () => {
    render(<Rating.Item />);
    const item = screen.getByRole("radio");
    expect(item.className).toContain("mask");
    expect(item.className).toContain("mask-star");
  });

  it("applies variant masks", () => {
    render(
      <div>
        <Rating.Item variant="star" data-testid="star" />
        <Rating.Item variant="star-2" data-testid="star2" />
        <Rating.Item variant="heart" data-testid="heart" />
      </div>,
    );
    expect(screen.getByTestId("star").className).toContain("mask-star");
    expect(screen.getByTestId("star2").className).toContain("mask-star-2");
    expect(screen.getByTestId("heart").className).toContain("mask-heart");
  });

  it("applies hidden class", () => {
    render(<Rating.Item hidden data-testid="hidden" />);
    expect(screen.getByTestId("hidden").className).toContain("rating-hidden");
  });

  it("applies half classes", () => {
    render(
      <div>
        <Rating.Item half={1} data-testid="half1" />
        <Rating.Item half={2} data-testid="half2" />
      </div>,
    );
    expect(screen.getByTestId("half1").className).toContain("mask-half-1");
    expect(screen.getByTestId("half2").className).toContain("mask-half-2");
  });

  it("merges custom className", () => {
    render(<Rating.Item className="custom-class" />);
    expect(screen.getByRole("radio").className).toContain("custom-class");
  });

  it("forwards native input props", () => {
    render(
      <Rating.Item
        name="test-rating"
        value="3"
        defaultChecked
        disabled
        aria-label="3 stars"
        data-testid="native"
      />,
    );
    const item = screen.getByTestId("native") as HTMLInputElement;
    expect(item.name).toBe("test-rating");
    expect(item.value).toBe("3");
    expect(item.checked).toBe(true);
    expect(item.disabled).toBe(true);
    expect(item.getAttribute("aria-label")).toBe("3 stars");
  });

  it("forwards ref to the input element", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Rating.Item ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current?.tagName).toBe("INPUT");
  });
});

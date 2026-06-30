import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Carousel from "../Carousel";

afterEach(() => {
  cleanup();
});

describe("Carousel", () => {
  it("renders a div with carousel class", () => {
    render(
      <Carousel data-testid="carousel">
        <Carousel.Item>item</Carousel.Item>
      </Carousel>,
    );
    const el = screen.getByTestId("carousel");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("carousel");
  });

  it("applies carousel-center snap", () => {
    render(
      <Carousel data-testid="carousel" snap="center">
        <Carousel.Item>item</Carousel.Item>
      </Carousel>,
    );
    expect(screen.getByTestId("carousel").className).toContain(
      "carousel-center",
    );
  });

  it("applies carousel-end snap", () => {
    render(
      <Carousel data-testid="carousel" snap="end">
        <Carousel.Item>item</Carousel.Item>
      </Carousel>,
    );
    expect(screen.getByTestId("carousel").className).toContain("carousel-end");
  });

  it("applies carousel-start snap", () => {
    render(
      <Carousel data-testid="carousel" snap="start">
        <Carousel.Item>item</Carousel.Item>
      </Carousel>,
    );
    expect(screen.getByTestId("carousel").className).toContain(
      "carousel-start",
    );
  });

  it("applies carousel-horizontal", () => {
    render(
      <Carousel data-testid="carousel" horizontal>
        <Carousel.Item>item</Carousel.Item>
      </Carousel>,
    );
    expect(screen.getByTestId("carousel").className).toContain(
      "carousel-horizontal",
    );
  });

  it("applies carousel-vertical", () => {
    render(
      <Carousel data-testid="carousel" vertical>
        <Carousel.Item>item</Carousel.Item>
      </Carousel>,
    );
    expect(screen.getByTestId("carousel").className).toContain(
      "carousel-vertical",
    );
  });

  it("renders Item with carousel-item class", () => {
    render(
      <Carousel>
        <Carousel.Item data-testid="item">content</Carousel.Item>
      </Carousel>,
    );
    const el = screen.getByTestId("item");
    expect(el.className).toContain("carousel-item");
  });

  it("merges custom className on container", () => {
    render(
      <Carousel data-testid="carousel" className="rounded-box">
        <Carousel.Item>item</Carousel.Item>
      </Carousel>,
    );
    expect(screen.getByTestId("carousel").className).toContain("rounded-box");
  });

  it("merges custom className on Item", () => {
    render(
      <Carousel>
        <Carousel.Item data-testid="item" className="w-full">
          item
        </Carousel.Item>
      </Carousel>,
    );
    expect(screen.getByTestId("item").className).toContain("w-full");
  });

  it("forwards additional props", () => {
    render(
      <Carousel data-testid="carousel">
        <Carousel.Item>item</Carousel.Item>
      </Carousel>,
    );
    expect(screen.getByTestId("carousel")).toBeDefined();
  });

  it("renders multiple items", () => {
    render(
      <Carousel data-testid="carousel">
        <Carousel.Item data-testid="item1">1</Carousel.Item>
        <Carousel.Item data-testid="item2">2</Carousel.Item>
        <Carousel.Item data-testid="item3">3</Carousel.Item>
      </Carousel>,
    );
    expect(screen.getByTestId("item1")).toBeDefined();
    expect(screen.getByTestId("item2")).toBeDefined();
    expect(screen.getByTestId("item3")).toBeDefined();
  });
});

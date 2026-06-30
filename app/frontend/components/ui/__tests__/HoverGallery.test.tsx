import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import HoverGallery from "../HoverGallery";

afterEach(() => {
  cleanup();
});

describe("HoverGallery", () => {
  it("renders a figure with hover-gallery class", () => {
    render(
      <HoverGallery data-testid="gallery">
        <img alt="test" src="img.jpg" />
      </HoverGallery>,
    );
    const el = screen.getByTestId("gallery");
    expect(el.tagName).toBe("FIGURE");
    expect(el.className).toContain("hover-gallery");
  });

  it("merges custom className", () => {
    render(
      <HoverGallery data-testid="gallery" className="max-w-60">
        <img alt="test" src="img.jpg" />
      </HoverGallery>,
    );
    expect(screen.getByTestId("gallery").className).toContain("max-w-60");
  });

  it("renders multiple images as children", () => {
    render(
      <HoverGallery data-testid="gallery">
        <img alt="img1" src="img1.jpg" data-testid="img1" />
        <img alt="img2" src="img2.jpg" data-testid="img2" />
        <img alt="img3" src="img3.jpg" data-testid="img3" />
      </HoverGallery>,
    );
    expect(screen.getByTestId("img1")).toBeDefined();
    expect(screen.getByTestId("img2")).toBeDefined();
    expect(screen.getByTestId("img3")).toBeDefined();
  });

  it("forwards additional props", () => {
    render(
      <HoverGallery data-testid="gallery">
        <img alt="test" src="img.jpg" />
      </HoverGallery>,
    );
    expect(screen.getByTestId("gallery")).toBeDefined();
  });
});

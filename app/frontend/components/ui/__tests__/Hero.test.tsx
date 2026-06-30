import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Hero from "../Hero";

afterEach(() => {
  cleanup();
});

describe("Hero", () => {
  it("renders a div with hero class", () => {
    render(
      <Hero data-testid="hero">
        <Hero.Content>content</Hero.Content>
      </Hero>,
    );
    const el = screen.getByTestId("hero");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("hero");
  });

  it("renders Content with hero-content class", () => {
    render(
      <Hero>
        <Hero.Content data-testid="content">content</Hero.Content>
      </Hero>,
    );
    const el = screen.getByTestId("content");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("hero-content");
  });

  it("renders Overlay with hero-overlay class", () => {
    render(
      <Hero>
        <Hero.Overlay data-testid="overlay" />
      </Hero>,
    );
    const el = screen.getByTestId("overlay");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("hero-overlay");
  });

  it("merges custom className on container", () => {
    render(
      <Hero data-testid="hero" className="min-h-[30rem] rounded bg-base-200">
        <Hero.Content>content</Hero.Content>
      </Hero>,
    );
    expect(screen.getByTestId("hero").className).toContain("min-h-[30rem]");
    expect(screen.getByTestId("hero").className).toContain("bg-base-200");
  });

  it("merges custom className on Content", () => {
    render(
      <Hero>
        <Hero.Content data-testid="content" className="text-center">
          content
        </Hero.Content>
      </Hero>,
    );
    expect(screen.getByTestId("content").className).toContain("text-center");
  });

  it("merges custom className on Overlay", () => {
    render(
      <Hero>
        <Hero.Overlay data-testid="overlay" className="rounded" />
      </Hero>,
    );
    expect(screen.getByTestId("overlay").className).toContain("rounded");
  });

  it("passes additional HTML attributes", () => {
    render(
      <Hero data-testid="hero" role="banner">
        <Hero.Content>content</Hero.Content>
      </Hero>,
    );
    expect(screen.getByTestId("hero").getAttribute("role")).toBe("banner");
  });
});

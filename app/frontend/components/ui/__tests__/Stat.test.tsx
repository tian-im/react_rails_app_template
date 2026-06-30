import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Stats from "../Stat";

afterEach(() => {
  cleanup();
});

describe("Stats", () => {
  it("renders a div with stats class", () => {
    render(
      <Stats data-testid="stats">
        <Stats.Stat>test</Stats.Stat>
      </Stats>,
    );
    const el = screen.getByTestId("stats");
    expect(el.className).toContain("stats");
  });

  it("adds stats-vertical when vertical is true", () => {
    render(
      <Stats data-testid="stats" vertical>
        <Stats.Stat>test</Stats.Stat>
      </Stats>,
    );
    const el = screen.getByTestId("stats");
    expect(el.className).toContain("stats-vertical");
  });

  it("merges custom className", () => {
    render(
      <Stats data-testid="stats" className="shadow">
        <Stats.Stat>test</Stats.Stat>
      </Stats>,
    );
    const el = screen.getByTestId("stats");
    expect(el.className).toContain("shadow");
  });

  it("renders Stat with stat class", () => {
    render(
      <Stats>
        <Stats.Stat data-testid="stat">content</Stats.Stat>
      </Stats>,
    );
    const el = screen.getByTestId("stat");
    expect(el.className).toContain("stat");
  });

  it("renders Title with stat-title class", () => {
    render(
      <Stats>
        <Stats.Stat>
          <Stats.Title data-testid="title">Total Views</Stats.Title>
        </Stats.Stat>
      </Stats>,
    );
    const el = screen.getByTestId("title");
    expect(el.className).toContain("stat-title");
    expect(el.textContent).toBe("Total Views");
  });

  it("renders Value with stat-value class", () => {
    render(
      <Stats>
        <Stats.Stat>
          <Stats.Value data-testid="value">89,400</Stats.Value>
        </Stats.Stat>
      </Stats>,
    );
    const el = screen.getByTestId("value");
    expect(el.className).toContain("stat-value");
    expect(el.textContent).toBe("89,400");
  });

  it("renders Desc with stat-desc class", () => {
    render(
      <Stats>
        <Stats.Stat>
          <Stats.Desc data-testid="desc">21% more</Stats.Desc>
        </Stats.Stat>
      </Stats>,
    );
    const el = screen.getByTestId("desc");
    expect(el.className).toContain("stat-desc");
    expect(el.textContent).toBe("21% more");
  });

  it("renders Figure with stat-figure class", () => {
    render(
      <Stats>
        <Stats.Stat>
          <Stats.Figure data-testid="figure">icon</Stats.Figure>
        </Stats.Stat>
      </Stats>,
    );
    const el = screen.getByTestId("figure");
    expect(el.className).toContain("stat-figure");
  });

  it("renders Actions with stat-actions class", () => {
    render(
      <Stats>
        <Stats.Stat>
          <Stats.Actions data-testid="actions">
            <button>Click</button>
          </Stats.Actions>
        </Stats.Stat>
      </Stats>,
    );
    const el = screen.getByTestId("actions");
    expect(el.className).toContain("stat-actions");
  });

  it("merges custom className on sub-components", () => {
    render(
      <Stats>
        <Stats.Stat>
          <Stats.Value className="text-primary" data-testid="custom-value">
            42
          </Stats.Value>
        </Stats.Stat>
      </Stats>,
    );
    const el = screen.getByTestId("custom-value");
    expect(el.className).toContain("text-primary");
  });

  it("forwards additional props to container", () => {
    render(
      <Stats data-testid="my-stats">
        <Stats.Stat>test</Stats.Stat>
      </Stats>,
    );
    expect(screen.getByTestId("my-stats")).toBeDefined();
  });
});

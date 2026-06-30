import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Drawer from "../Drawer";

afterEach(() => {
  cleanup();
});

describe("Drawer", () => {
  it("renders a div with drawer class", () => {
    render(
      <Drawer data-testid="drawer">
        <Drawer.Content>content</Drawer.Content>
      </Drawer>,
    );
    const el = screen.getByTestId("drawer");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("drawer");
  });

  it("applies drawer-end class when end prop is true", () => {
    render(
      <Drawer data-testid="drawer" end>
        <Drawer.Content>content</Drawer.Content>
      </Drawer>,
    );
    expect(screen.getByTestId("drawer").className).toContain("drawer-end");
  });

  it("applies drawer-open class when open prop is true", () => {
    render(
      <Drawer data-testid="drawer" open>
        <Drawer.Content>content</Drawer.Content>
      </Drawer>,
    );
    expect(screen.getByTestId("drawer").className).toContain("drawer-open");
  });

  it("renders Toggle with drawer-toggle class and type checkbox", () => {
    render(
      <Drawer>
        <Drawer.Toggle data-testid="toggle" />
      </Drawer>,
    );
    const el = screen.getByTestId("toggle");
    expect(el.tagName).toBe("INPUT");
    expect(el.className).toContain("drawer-toggle");
    expect(el.getAttribute("type")).toBe("checkbox");
  });

  it("renders Content with drawer-content class", () => {
    render(
      <Drawer>
        <Drawer.Content data-testid="content">content</Drawer.Content>
      </Drawer>,
    );
    const el = screen.getByTestId("content");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("drawer-content");
  });

  it("renders Side with drawer-side class", () => {
    render(
      <Drawer>
        <Drawer.Side data-testid="side">sidebar</Drawer.Side>
      </Drawer>,
    );
    const el = screen.getByTestId("side");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("drawer-side");
  });

  it("renders Overlay with drawer-overlay class", () => {
    render(
      <Drawer>
        <Drawer.Overlay data-testid="overlay" />
      </Drawer>,
    );
    const el = screen.getByTestId("overlay");
    expect(el.tagName).toBe("LABEL");
    expect(el.className).toContain("drawer-overlay");
  });

  it("merges custom className on container", () => {
    render(
      <Drawer data-testid="drawer" className="h-56 rounded">
        <Drawer.Content>content</Drawer.Content>
      </Drawer>,
    );
    expect(screen.getByTestId("drawer").className).toContain("h-56");
    expect(screen.getByTestId("drawer").className).toContain("rounded");
  });

  it("passes additional HTML attributes", () => {
    render(
      <Drawer data-testid="drawer" role="navigation">
        <Drawer.Content>content</Drawer.Content>
      </Drawer>,
    );
    expect(screen.getByTestId("drawer").getAttribute("role")).toBe(
      "navigation",
    );
  });
});

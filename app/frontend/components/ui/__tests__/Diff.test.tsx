import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Diff from "../Diff";

afterEach(() => {
  cleanup();
});

describe("Diff", () => {
  it("renders a figure element with diff class", () => {
    render(<Diff data-testid="diff">content</Diff>);
    const el = screen.getByTestId("diff");
    expect(el.tagName).toBe("FIGURE");
    expect(el.className).toContain("diff");
  });

  it("renders Item1 with diff-item-1 class", () => {
    render(
      <Diff>
        <Diff.Item1 data-testid="item1">first</Diff.Item1>
      </Diff>,
    );
    const el = screen.getByTestId("item1");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("diff-item-1");
  });

  it("renders Item2 with diff-item-2 class", () => {
    render(
      <Diff>
        <Diff.Item2 data-testid="item2">second</Diff.Item2>
      </Diff>,
    );
    const el = screen.getByTestId("item2");
    expect(el.className).toContain("diff-item-2");
  });

  it("renders Resizer with diff-resizer class", () => {
    render(
      <Diff>
        <Diff.Resizer data-testid="resizer" />
      </Diff>,
    );
    const el = screen.getByTestId("resizer");
    expect(el.className).toContain("diff-resizer");
  });

  it("merges custom className on container", () => {
    render(
      <Diff data-testid="diff" className="aspect-16/9 rounded-field">
        content
      </Diff>,
    );
    const el = screen.getByTestId("diff");
    expect(el.className).toContain("aspect-16/9");
    expect(el.className).toContain("rounded-field");
  });

  it("merges custom className on sub-components", () => {
    render(
      <Diff>
        <Diff.Item1 data-testid="item1" className="custom-class">
          first
        </Diff.Item1>
      </Diff>,
    );
    const el = screen.getByTestId("item1");
    expect(el.className).toContain("custom-class");
  });

  it("forwards additional props to figure", () => {
    render(
      <Diff data-testid="diff" tabIndex={0}>
        content
      </Diff>,
    );
    const el = screen.getByTestId("diff");
    expect(el.getAttribute("tabindex")).toBe("0");
  });

  it("renders the full diff structure", () => {
    render(
      <Diff data-testid="diff">
        <Diff.Item1>first</Diff.Item1>
        <Diff.Item2>second</Diff.Item2>
        <Diff.Resizer />
      </Diff>,
    );
    const el = screen.getByTestId("diff");
    expect(el.children).toHaveLength(3);
    expect(el.children[0].className).toContain("diff-item-1");
    expect(el.children[1].className).toContain("diff-item-2");
    expect(el.children[2].className).toContain("diff-resizer");
  });
});

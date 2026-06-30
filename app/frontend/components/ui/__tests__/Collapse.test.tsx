import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Collapse from "../Collapse";

afterEach(() => {
  cleanup();
});

describe("Collapse", () => {
  it("renders a div with collapse class", () => {
    render(
      <Collapse data-testid="collapse">
        <Collapse.Title>title</Collapse.Title>
      </Collapse>,
    );
    const el = screen.getByTestId("collapse");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("collapse");
  });

  it("adds collapse-arrow when arrow is true", () => {
    render(
      <Collapse data-testid="collapse" arrow>
        <Collapse.Title>title</Collapse.Title>
      </Collapse>,
    );
    expect(screen.getByTestId("collapse").className).toContain(
      "collapse-arrow",
    );
  });

  it("adds collapse-plus when plus is true", () => {
    render(
      <Collapse data-testid="collapse" plus>
        <Collapse.Title>title</Collapse.Title>
      </Collapse>,
    );
    expect(screen.getByTestId("collapse").className).toContain("collapse-plus");
  });

  it("adds collapse-open when open is true", () => {
    render(
      <Collapse data-testid="collapse" open>
        <Collapse.Title>title</Collapse.Title>
      </Collapse>,
    );
    expect(screen.getByTestId("collapse").className).toContain("collapse-open");
  });

  it("adds collapse-close when close is true", () => {
    render(
      <Collapse data-testid="collapse" close>
        <Collapse.Title>title</Collapse.Title>
      </Collapse>,
    );
    expect(screen.getByTestId("collapse").className).toContain(
      "collapse-close",
    );
  });

  it("renders Title with collapse-title class", () => {
    render(
      <Collapse>
        <Collapse.Title data-testid="title">
          How do I create an account?
        </Collapse.Title>
      </Collapse>,
    );
    const el = screen.getByTestId("title");
    expect(el.className).toContain("collapse-title");
    expect(el.textContent).toBe("How do I create an account?");
  });

  it("renders Content with collapse-content class", () => {
    render(
      <Collapse>
        <Collapse.Content data-testid="content">
          Click the Sign Up button.
        </Collapse.Content>
      </Collapse>,
    );
    const el = screen.getByTestId("content");
    expect(el.className).toContain("collapse-content");
  });

  it("merges custom className on container", () => {
    render(
      <Collapse
        data-testid="collapse"
        className="bg-base-100 border border-base-300"
      >
        <Collapse.Title>title</Collapse.Title>
      </Collapse>,
    );
    const el = screen.getByTestId("collapse");
    expect(el.className).toContain("bg-base-100");
    expect(el.className).toContain("border");
  });

  it("merges custom className on sub-components", () => {
    render(
      <Collapse>
        <Collapse.Title data-testid="title" className="font-semibold">
          title
        </Collapse.Title>
        <Collapse.Content data-testid="content" className="text-sm">
          content
        </Collapse.Content>
      </Collapse>,
    );
    expect(screen.getByTestId("title").className).toContain("font-semibold");
    expect(screen.getByTestId("content").className).toContain("text-sm");
  });

  it("forwards additional props to container", () => {
    render(
      <Collapse data-testid="collapse" tabIndex={0}>
        <Collapse.Title>title</Collapse.Title>
      </Collapse>,
    );
    expect(screen.getByTestId("collapse").getAttribute("tabindex")).toBe("0");
  });

  it("renders with checkbox input as child", () => {
    render(
      <Collapse data-testid="collapse">
        <input type="checkbox" data-testid="checkbox" />
        <Collapse.Title>title</Collapse.Title>
        <Collapse.Content>content</Collapse.Content>
      </Collapse>,
    );
    const checkbox = screen.getByTestId("checkbox");
    expect(checkbox.getAttribute("type")).toBe("checkbox");
    const el = screen.getByTestId("collapse");
    expect(el.children[0]).toBe(checkbox);
  });
});

import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Accordion from "../Accordion";

afterEach(() => {
  cleanup();
});

describe("Accordion", () => {
  it("renders a div with collapse class", () => {
    render(
      <Accordion data-testid="item" name="acc">
        <Accordion.Title>title</Accordion.Title>
      </Accordion>,
    );
    const el = screen.getByTestId("item");
    expect(el.className).toContain("collapse");
  });

  it("renders a radio input as first child", () => {
    render(
      <Accordion data-testid="item" name="acc">
        <Accordion.Title>title</Accordion.Title>
      </Accordion>,
    );
    const el = screen.getByTestId("item");
    const input = el.children[0] as HTMLInputElement;
    expect(input.tagName).toBe("INPUT");
    expect(input.type).toBe("radio");
  });

  it("passes name to the radio input", () => {
    render(
      <Accordion data-testid="item" name="my-accordion">
        <Accordion.Title>title</Accordion.Title>
      </Accordion>,
    );
    const el = screen.getByTestId("item");
    const input = el.children[0] as HTMLInputElement;
    expect(input.name).toBe("my-accordion");
  });

  it("sets defaultChecked on radio input", () => {
    render(
      <Accordion data-testid="item1" name="acc" defaultChecked>
        <Accordion.Title>title</Accordion.Title>
      </Accordion>,
    );
    const el = screen.getByTestId("item1");
    const input = el.children[0] as HTMLInputElement;
    expect(input.defaultChecked).toBe(true);
  });

  it("applies arrow modifier", () => {
    render(
      <Accordion data-testid="item" name="acc" arrow>
        <Accordion.Title>title</Accordion.Title>
      </Accordion>,
    );
    expect(screen.getByTestId("item").className).toContain("collapse-arrow");
  });

  it("applies plus modifier", () => {
    render(
      <Accordion data-testid="item" name="acc" plus>
        <Accordion.Title>title</Accordion.Title>
      </Accordion>,
    );
    expect(screen.getByTestId("item").className).toContain("collapse-plus");
  });

  it("renders Title with collapse-title class", () => {
    render(
      <Accordion name="acc">
        <Accordion.Title data-testid="title">
          How do I create an account?
        </Accordion.Title>
      </Accordion>,
    );
    const el = screen.getByTestId("title");
    expect(el.className).toContain("collapse-title");
  });

  it("renders Content with collapse-content class", () => {
    render(
      <Accordion name="acc">
        <Accordion.Content data-testid="content">content</Accordion.Content>
      </Accordion>,
    );
    const el = screen.getByTestId("content");
    expect(el.className).toContain("collapse-content");
  });

  it("merges custom className", () => {
    render(
      <Accordion data-testid="item" name="acc" className="bg-base-100 border">
        <Accordion.Title>title</Accordion.Title>
      </Accordion>,
    );
    expect(screen.getByTestId("item").className).toContain("bg-base-100");
    expect(screen.getByTestId("item").className).toContain("border");
  });

  it("forwards additional props to container", () => {
    render(
      <Accordion data-testid="item" name="acc">
        <Accordion.Title>title</Accordion.Title>
      </Accordion>,
    );
    expect(screen.getByTestId("item")).toBeDefined();
  });
});

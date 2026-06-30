import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Fieldset from "../Fieldset";

afterEach(() => {
  cleanup();
});

describe("Fieldset", () => {
  it("renders a fieldset element with fieldset class", () => {
    render(
      <Fieldset>
        <Fieldset.Legend>Fieldset Title</Fieldset.Legend>
      </Fieldset>,
    );
    const legend = screen.getByText("Fieldset Title");
    const fieldset = legend.closest("fieldset");
    expect(fieldset).toBeDefined();
    expect(fieldset!.className).toContain("fieldset");
  });

  it("renders legend with fieldset-legend class", () => {
    render(
      <Fieldset>
        <Fieldset.Legend>Unique Legend Title</Fieldset.Legend>
      </Fieldset>,
    );
    const legend = screen.getByText("Unique Legend Title");
    expect(legend.tagName).toBe("LEGEND");
    expect(legend.className).toContain("fieldset-legend");
  });

  it("renders label as <p> by default with label class", () => {
    render(
      <Fieldset>
        <Fieldset.Label>Unique Description text</Fieldset.Label>
      </Fieldset>,
    );
    const label = screen.getByText("Unique Description text");
    expect(label.tagName).toBe("P");
    expect(label.className).toContain("label");
  });

  it('renders label as <label> when as="label"', () => {
    render(
      <Fieldset>
        <Fieldset.Label as="label" htmlFor="test">
          Unique Field label
        </Fieldset.Label>
      </Fieldset>,
    );
    const label = screen.getByText("Unique Field label");
    expect(label.tagName).toBe("LABEL");
    expect(label.getAttribute("for")).toBe("test");
  });

  it("merges custom className on fieldset", () => {
    render(
      <Fieldset className="custom-class">
        <Fieldset.Legend>Custom Class Title</Fieldset.Legend>
      </Fieldset>,
    );
    const legend = screen.getByText("Custom Class Title");
    const fieldset = legend.closest("fieldset");
    expect(fieldset!.className).toContain("custom-class");
  });

  it("merges custom className on legend", () => {
    render(
      <Fieldset>
        <Fieldset.Legend className="legend-custom">
          Legend Custom Title
        </Fieldset.Legend>
      </Fieldset>,
    );
    const legend = screen.getByText("Legend Custom Title");
    expect(legend.className).toContain("legend-custom");
  });

  it("merges custom className on label", () => {
    render(
      <Fieldset>
        <Fieldset.Label className="label-custom">
          Custom Description text
        </Fieldset.Label>
      </Fieldset>,
    );
    const label = screen.getByText("Custom Description text");
    expect(label.className).toContain("label-custom");
  });

  it("forwards additional props to fieldset", () => {
    render(
      <Fieldset data-testid="my-fieldset" disabled>
        <Fieldset.Legend>Forwarded Props Title</Fieldset.Legend>
      </Fieldset>,
    );
    const fieldset = screen.getByTestId("my-fieldset") as HTMLFieldSetElement;
    expect(fieldset.disabled).toBe(true);
  });

  it("renders children correctly", () => {
    render(
      <Fieldset>
        <Fieldset.Legend>Children Legend</Fieldset.Legend>
        <input type="text" placeholder="Children Input field" />
        <Fieldset.Label>Children Description</Fieldset.Label>
      </Fieldset>,
    );
    expect(screen.getByText("Children Legend")).toBeDefined();
    expect(screen.getByPlaceholderText("Children Input field")).toBeDefined();
    expect(screen.getByText("Children Description")).toBeDefined();
  });
});

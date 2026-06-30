import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Select from "../Select";

afterEach(() => {
  cleanup();
});

describe("Select", () => {
  it("renders with default props", () => {
    render(
      <Select>
        <option>Option 1</option>
      </Select>,
    );
    const select = screen.getByRole("combobox");
    expect(select).toBeDefined();
    expect(select.className).toContain("select");
  });

  it("renders as a <select> element", () => {
    render(
      <Select>
        <option>Option 1</option>
      </Select>,
    );
    const select = screen.getByRole("combobox");
    expect(select.tagName).toBe("SELECT");
  });

  it("applies color classes", () => {
    render(
      <Select color="primary">
        <option>Option 1</option>
      </Select>,
    );
    expect(screen.getByRole("combobox").className).toContain("select-primary");
  });

  it("applies all color classes", () => {
    render(
      <div>
        <Select color="neutral">
          <option>Neutral</option>
        </Select>
        <Select color="primary">
          <option>Primary</option>
        </Select>
        <Select color="secondary">
          <option>Secondary</option>
        </Select>
        <Select color="accent">
          <option>Accent</option>
        </Select>
        <Select color="info">
          <option>Info</option>
        </Select>
        <Select color="success">
          <option>Success</option>
        </Select>
        <Select color="warning">
          <option>Warning</option>
        </Select>
        <Select color="error">
          <option>Error</option>
        </Select>
      </div>,
    );
    const selects = screen.getAllByRole("combobox");
    expect(selects[0].className).toContain("select-neutral");
    expect(selects[1].className).toContain("select-primary");
    expect(selects[2].className).toContain("select-secondary");
    expect(selects[3].className).toContain("select-accent");
    expect(selects[4].className).toContain("select-info");
    expect(selects[5].className).toContain("select-success");
    expect(selects[6].className).toContain("select-warning");
    expect(selects[7].className).toContain("select-error");
  });

  it("applies ghost class", () => {
    render(
      <Select ghost>
        <option>Ghost</option>
      </Select>,
    );
    expect(screen.getByRole("combobox").className).toContain("select-ghost");
  });

  it("applies size classes", () => {
    render(
      <Select size="lg">
        <option>Large</option>
      </Select>,
    );
    expect(screen.getByRole("combobox").className).toContain("select-lg");
  });

  it("applies all size classes", () => {
    render(
      <div>
        <Select size="xs">
          <option>XSmall</option>
        </Select>
        <Select size="sm">
          <option>Small</option>
        </Select>
        <Select size="md">
          <option>Medium</option>
        </Select>
        <Select size="lg">
          <option>Large</option>
        </Select>
        <Select size="xl">
          <option>XLarge</option>
        </Select>
      </div>,
    );
    const selects = screen.getAllByRole("combobox");
    expect(selects[0].className).toContain("select-xs");
    expect(selects[1].className).toContain("select-sm");
    expect(selects[2].className).toContain("select-md");
    expect(selects[3].className).toContain("select-lg");
    expect(selects[4].className).toContain("select-xl");
  });

  it("merges custom className", () => {
    render(
      <Select className="custom-class">
        <option>Custom</option>
      </Select>,
    );
    expect(screen.getByRole("combobox").className).toContain("custom-class");
  });

  it("forwards native select props", () => {
    render(
      <Select disabled required>
        <option>Native</option>
      </Select>,
    );
    const select = screen.getByRole("combobox") as HTMLSelectElement;
    expect(select.disabled).toBe(true);
    expect(select.required).toBe(true);
  });

  it("renders without select class when plain is set", () => {
    render(
      <Select plain>
        <option>Plain</option>
      </Select>,
    );
    expect(screen.getByRole("combobox").className).not.toContain("select");
  });

  it("renders without color/size/ghost when plain is set", () => {
    render(
      <Select plain color="primary" size="lg" ghost>
        <option>Plain</option>
      </Select>,
    );
    const select = screen.getByRole("combobox");
    expect(select.className).not.toContain("select");
    expect(select.className).not.toContain("select-primary");
    expect(select.className).not.toContain("select-lg");
    expect(select.className).not.toContain("select-ghost");
  });

  it("renders children options", () => {
    render(
      <Select>
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
        <option value="3">Option 3</option>
      </Select>,
    );
    const select = screen.getByRole("combobox");
    expect(select.children.length).toBe(3);
  });
});

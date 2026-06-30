import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Dropdown from "../Dropdown";

afterEach(() => {
  cleanup();
});

describe("Dropdown", () => {
  it("renders a div with dropdown class", () => {
    render(
      <Dropdown data-testid="dropdown">
        <div>trigger</div>
        <Dropdown.Content>content</Dropdown.Content>
      </Dropdown>,
    );
    const el = screen.getByTestId("dropdown");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("dropdown");
  });

  it("applies placement classes", () => {
    render(
      <Dropdown data-testid="dropdown" top left>
        <div>trigger</div>
        <Dropdown.Content>content</Dropdown.Content>
      </Dropdown>,
    );
    expect(screen.getByTestId("dropdown").className).toContain("dropdown-top");
    expect(screen.getByTestId("dropdown").className).toContain("dropdown-left");
  });

  it("applies bottom and right placement", () => {
    render(
      <Dropdown data-testid="dropdown" bottom right>
        <div>trigger</div>
        <Dropdown.Content>content</Dropdown.Content>
      </Dropdown>,
    );
    expect(screen.getByTestId("dropdown").className).toContain(
      "dropdown-bottom",
    );
    expect(screen.getByTestId("dropdown").className).toContain(
      "dropdown-right",
    );
  });

  it("applies alignment classes", () => {
    render(
      <Dropdown data-testid="dropdown" center end>
        <div>trigger</div>
        <Dropdown.Content>content</Dropdown.Content>
      </Dropdown>,
    );
    expect(screen.getByTestId("dropdown").className).toContain(
      "dropdown-center",
    );
    expect(screen.getByTestId("dropdown").className).toContain("dropdown-end");
  });

  it("applies start alignment", () => {
    render(
      <Dropdown data-testid="dropdown" start>
        <div>trigger</div>
        <Dropdown.Content>content</Dropdown.Content>
      </Dropdown>,
    );
    expect(screen.getByTestId("dropdown").className).toContain(
      "dropdown-start",
    );
  });

  it("applies modifier classes", () => {
    render(
      <Dropdown data-testid="dropdown" hover open close>
        <div>trigger</div>
        <Dropdown.Content>content</Dropdown.Content>
      </Dropdown>,
    );
    expect(screen.getByTestId("dropdown").className).toContain(
      "dropdown-hover",
    );
    expect(screen.getByTestId("dropdown").className).toContain("dropdown-open");
    expect(screen.getByTestId("dropdown").className).toContain(
      "dropdown-close",
    );
  });

  it("renders Content with dropdown-content class", () => {
    render(
      <Dropdown>
        <div>trigger</div>
        <Dropdown.Content data-testid="content">menu</Dropdown.Content>
      </Dropdown>,
    );
    const el = screen.getByTestId("content");
    expect(el.className).toContain("dropdown-content");
  });

  it("merges custom className", () => {
    render(
      <Dropdown data-testid="dropdown" className="mb-32">
        <div>trigger</div>
        <Dropdown.Content>content</Dropdown.Content>
      </Dropdown>,
    );
    expect(screen.getByTestId("dropdown").className).toContain("mb-32");
  });
});

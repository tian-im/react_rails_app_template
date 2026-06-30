import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import List from "../List";

afterEach(() => {
  cleanup();
});

describe("List", () => {
  it("renders as a <ul> with list class", () => {
    render(<List data-testid="list" />);
    const el = screen.getByTestId("list");
    expect(el.tagName).toBe("UL");
    expect(el.className).toContain("list");
  });

  it("renders children", () => {
    render(
      <List>
        <span data-testid="child">item</span>
      </List>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("merges custom className", () => {
    render(
      <List
        className="bg-base-100 rounded-box shadow-md"
        data-testid="styled"
      />,
    );
    expect(screen.getByTestId("styled").className).toContain("bg-base-100");
    expect(screen.getByTestId("styled").className).toContain("shadow-md");
  });

  it("forwards native ul props", () => {
    render(<List data-testid="native" aria-label="Song list" />);
    expect(screen.getByTestId("native").getAttribute("aria-label")).toBe(
      "Song list",
    );
  });
});

describe("List.Row", () => {
  it("renders as a <li> with list-row class", () => {
    render(<List.Row data-testid="row">content</List.Row>);
    const el = screen.getByTestId("row");
    expect(el.tagName).toBe("LI");
    expect(el.className).toContain("list-row");
    expect(el.textContent).toBe("content");
  });

  it("renders children", () => {
    render(
      <List.Row>
        <span data-testid="child">cell</span>
      </List.Row>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("merges custom className", () => {
    render(
      <List.Row className="p-4" data-testid="styled">
        item
      </List.Row>,
    );
    expect(screen.getByTestId("styled").className).toContain("p-4");
  });
});

describe("List.ColWrap", () => {
  it("renders a div with list-col-wrap class", () => {
    render(<List.ColWrap data-testid="colwrap">content</List.ColWrap>);
    const el = screen.getByTestId("colwrap");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("list-col-wrap");
    expect(el.textContent).toBe("content");
  });

  it("merges custom className", () => {
    render(
      <List.ColWrap className="p-2" data-testid="colwrap">
        content
      </List.ColWrap>,
    );
    expect(screen.getByTestId("colwrap").className).toContain("p-2");
  });
});

describe("List.ColGrow", () => {
  it("renders a div with list-col-grow class", () => {
    render(<List.ColGrow data-testid="colgrow">content</List.ColGrow>);
    const el = screen.getByTestId("colgrow");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("list-col-grow");
    expect(el.textContent).toBe("content");
  });

  it("merges custom className", () => {
    render(
      <List.ColGrow className="p-2" data-testid="colgrow">
        content
      </List.ColGrow>,
    );
    expect(screen.getByTestId("colgrow").className).toContain("p-2");
  });
});

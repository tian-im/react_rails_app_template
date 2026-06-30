import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { createRef } from "react";
import Table from "../Table";

afterEach(() => {
  cleanup();
});

describe("Table", () => {
  it("renders with default props", () => {
    render(<Table data-testid="table" />);
    const table = screen.getByTestId("table");
    expect(table).toBeDefined();
    expect(table.className).toContain("table");
  });

  it("renders as a <table> element", () => {
    render(<Table data-testid="table" />);
    expect(screen.getByTestId("table").tagName).toBe("TABLE");
  });

  it("renders children", () => {
    render(
      <Table>
        <tbody data-testid="body">
          <tr>
            <td>content</td>
          </tr>
        </tbody>
      </Table>,
    );
    const body = screen.getByTestId("body");
    expect(body).toBeDefined();
    expect(body.tagName).toBe("TBODY");
  });

  it("applies size classes", () => {
    render(
      <div>
        <Table size="xs" data-testid="xs" />
        <Table size="sm" data-testid="sm" />
        <Table size="md" data-testid="md" />
        <Table size="lg" data-testid="lg" />
        <Table size="xl" data-testid="xl" />
      </div>,
    );
    expect(screen.getByTestId("xs").className).toContain("table-xs");
    expect(screen.getByTestId("sm").className).toContain("table-sm");
    expect(screen.getByTestId("md").className).toContain("table-md");
    expect(screen.getByTestId("lg").className).toContain("table-lg");
    expect(screen.getByTestId("xl").className).toContain("table-xl");
  });

  it("applies zebra class", () => {
    render(<Table zebra data-testid="zebra" />);
    expect(screen.getByTestId("zebra").className).toContain("table-zebra");
  });

  it("applies pin-rows class", () => {
    render(<Table pinRows data-testid="pinRows" />);
    expect(screen.getByTestId("pinRows").className).toContain("table-pin-rows");
  });

  it("applies pin-cols class", () => {
    render(<Table pinCols data-testid="pinCols" />);
    expect(screen.getByTestId("pinCols").className).toContain("table-pin-cols");
  });

  it("applies multiple modifier classes together", () => {
    render(<Table zebra pinRows pinCols size="sm" data-testid="combined" />);
    const el = screen.getByTestId("combined");
    expect(el.className).toContain("table-zebra");
    expect(el.className).toContain("table-pin-rows");
    expect(el.className).toContain("table-pin-cols");
    expect(el.className).toContain("table-sm");
  });

  it("merges custom className", () => {
    render(<Table className="custom-class" data-testid="custom" />);
    expect(screen.getByTestId("custom").className).toContain("custom-class");
  });

  it("forwards native table props", () => {
    render(
      <Table
        data-testid="native"
        aria-label="Team data table"
        id="team-table"
      />,
    );
    const table = screen.getByTestId("native");
    expect(table.getAttribute("aria-label")).toBe("Team data table");
    expect(table.getAttribute("id")).toBe("team-table");
  });

  it("forwards ref to the table element", () => {
    const ref = createRef<HTMLTableElement>();
    render(<Table ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLTableElement);
    expect(ref.current?.tagName).toBe("TABLE");
  });
});

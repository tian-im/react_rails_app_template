import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Pagination from "../Pagination";

afterEach(() => {
  cleanup();
});

describe("Pagination", () => {
  it("renders a div with join class", () => {
    render(
      <Pagination data-testid="pagination">
        <button>1</button>
      </Pagination>,
    );
    const el = screen.getByTestId("pagination");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("join");
  });

  it("applies join-vertical", () => {
    render(
      <Pagination data-testid="pagination" vertical>
        <button>1</button>
      </Pagination>,
    );
    expect(screen.getByTestId("pagination").className).toContain(
      "join-vertical",
    );
  });

  it("applies join-horizontal", () => {
    render(
      <Pagination data-testid="pagination" horizontal>
        <button>1</button>
      </Pagination>,
    );
    expect(screen.getByTestId("pagination").className).toContain(
      "join-horizontal",
    );
  });

  it("renders buttons as children", () => {
    render(
      <Pagination data-testid="pagination">
        <button>1</button>
        <button>2</button>
        <button>3</button>
      </Pagination>,
    );
    const el = screen.getByTestId("pagination");
    expect(el.children).toHaveLength(3);
  });

  it("merges custom className", () => {
    render(
      <Pagination data-testid="pagination" className="my-4">
        <button>1</button>
      </Pagination>,
    );
    expect(screen.getByTestId("pagination").className).toContain("my-4");
  });
});

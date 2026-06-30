import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Breadcrumbs from "../Breadcrumbs";

afterEach(() => {
  cleanup();
});

describe("Breadcrumbs", () => {
  it("renders a div with breadcrumbs class", () => {
    render(
      <Breadcrumbs data-testid="bc">
        <ul>
          <li>Home</li>
        </ul>
      </Breadcrumbs>,
    );
    const el = screen.getByTestId("bc");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("breadcrumbs");
  });

  it("renders a ul with li items inside", () => {
    render(
      <Breadcrumbs data-testid="bc">
        <ul data-testid="list">
          <li>Home</li>
          <li>Documents</li>
          <li>Add Document</li>
        </ul>
      </Breadcrumbs>,
    );
    expect(screen.getByTestId("list")).toBeDefined();
  });

  it("merges custom className", () => {
    render(
      <Breadcrumbs data-testid="bc" className="text-sm">
        <ul>
          <li>Home</li>
        </ul>
      </Breadcrumbs>,
    );
    expect(screen.getByTestId("bc").className).toContain("text-sm");
  });

  it("forwards additional props", () => {
    render(
      <Breadcrumbs data-testid="bc">
        <ul>
          <li>Home</li>
        </ul>
      </Breadcrumbs>,
    );
    expect(screen.getByTestId("bc")).toBeDefined();
  });
});

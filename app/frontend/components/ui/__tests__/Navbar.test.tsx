import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Navbar from "../Navbar";

afterEach(() => {
  cleanup();
});

describe("Navbar", () => {
  it("renders a div with navbar class", () => {
    render(
      <Navbar data-testid="navbar">
        <Navbar.Start>start</Navbar.Start>
      </Navbar>,
    );
    const el = screen.getByTestId("navbar");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("navbar");
  });

  it("renders Start with navbar-start class", () => {
    render(
      <Navbar>
        <Navbar.Start data-testid="start">start</Navbar.Start>
      </Navbar>,
    );
    const el = screen.getByTestId("start");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("navbar-start");
  });

  it("renders Center with navbar-center class", () => {
    render(
      <Navbar>
        <Navbar.Center data-testid="center">center</Navbar.Center>
      </Navbar>,
    );
    const el = screen.getByTestId("center");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("navbar-center");
  });

  it("renders End with navbar-end class", () => {
    render(
      <Navbar>
        <Navbar.End data-testid="end">end</Navbar.End>
      </Navbar>,
    );
    const el = screen.getByTestId("end");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("navbar-end");
  });

  it("merges custom className on container", () => {
    render(
      <Navbar data-testid="navbar" className="bg-base-100 shadow-sm">
        <Navbar.Start>content</Navbar.Start>
      </Navbar>,
    );
    expect(screen.getByTestId("navbar").className).toContain("bg-base-100");
    expect(screen.getByTestId("navbar").className).toContain("shadow-sm");
  });

  it("merges custom className on sub-components", () => {
    render(
      <Navbar>
        <Navbar.Start data-testid="start" className="flex-1">
          start
        </Navbar.Start>
        <Navbar.End data-testid="end" className="flex-none">
          end
        </Navbar.End>
      </Navbar>,
    );
    expect(screen.getByTestId("start").className).toContain("flex-1");
    expect(screen.getByTestId("end").className).toContain("flex-none");
  });

  it("passes additional HTML attributes", () => {
    render(
      <Navbar data-testid="navbar" role="navigation">
        <Navbar.Start>content</Navbar.Start>
      </Navbar>,
    );
    expect(screen.getByTestId("navbar").getAttribute("role")).toBe(
      "navigation",
    );
  });
});

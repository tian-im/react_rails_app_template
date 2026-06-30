import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Footer from "../Footer";

afterEach(() => {
  cleanup();
});

describe("Footer", () => {
  it("renders a footer element with footer class", () => {
    render(
      <Footer data-testid="footer">
        <nav>content</nav>
      </Footer>,
    );
    const el = screen.getByTestId("footer");
    expect(el.tagName).toBe("FOOTER");
    expect(el.className).toContain("footer");
  });

  it("applies footer-center class when center prop is true", () => {
    render(
      <Footer data-testid="footer" center>
        <nav>content</nav>
      </Footer>,
    );
    expect(screen.getByTestId("footer").className).toContain("footer-center");
  });

  it("applies footer-horizontal class when horizontal prop is true", () => {
    render(
      <Footer data-testid="footer" horizontal>
        <nav>content</nav>
      </Footer>,
    );
    expect(screen.getByTestId("footer").className).toContain(
      "footer-horizontal",
    );
  });

  it("applies footer-vertical class when vertical prop is true", () => {
    render(
      <Footer data-testid="footer" vertical>
        <nav>content</nav>
      </Footer>,
    );
    expect(screen.getByTestId("footer").className).toContain("footer-vertical");
  });

  it("renders Title with footer-title class", () => {
    render(
      <Footer>
        <Footer.Title data-testid="title">Services</Footer.Title>
      </Footer>,
    );
    const el = screen.getByTestId("title");
    expect(el.tagName).toBe("H6");
    expect(el.className).toContain("footer-title");
  });

  it("merges custom className on container", () => {
    render(
      <Footer
        data-testid="footer"
        className="p-10 bg-neutral text-neutral-content"
      >
        <nav>content</nav>
      </Footer>,
    );
    expect(screen.getByTestId("footer").className).toContain("p-10");
    expect(screen.getByTestId("footer").className).toContain("bg-neutral");
  });

  it("merges custom className on Title", () => {
    render(
      <Footer>
        <Footer.Title data-testid="title" className="text-lg">
          Title
        </Footer.Title>
      </Footer>,
    );
    expect(screen.getByTestId("title").className).toContain("text-lg");
  });
});

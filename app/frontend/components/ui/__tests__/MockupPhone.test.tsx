import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import MockupPhone from "../MockupPhone";

afterEach(() => {
  cleanup();
});

describe("MockupPhone", () => {
  it("renders a div with mockup-phone class", () => {
    render(<MockupPhone data-testid="el">content</MockupPhone>);
    const el = screen.getByTestId("el");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("mockup-phone");
  });

  it("renders Camera div with mockup-phone-camera class", () => {
    render(
      <MockupPhone>
        <MockupPhone.Camera data-testid="camera" />
      </MockupPhone>,
    );
    const el = screen.getByTestId("camera");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("mockup-phone-camera");
  });

  it("renders Display div with mockup-phone-display class", () => {
    render(
      <MockupPhone>
        <MockupPhone.Display data-testid="display">content</MockupPhone.Display>
      </MockupPhone>,
    );
    const el = screen.getByTestId("display");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("mockup-phone-display");
  });

  it("merges custom className", () => {
    render(
      <MockupPhone data-testid="el" className="border-[#ff8938]">
        content
      </MockupPhone>,
    );
    expect(screen.getByTestId("el").className).toContain("mockup-phone");
    expect(screen.getByTestId("el").className).toContain("border-[#ff8938]");
  });
});

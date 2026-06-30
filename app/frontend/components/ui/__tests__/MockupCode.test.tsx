import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import MockupCode from "../MockupCode";

afterEach(() => {
  cleanup();
});

describe("MockupCode", () => {
  it("renders a div with mockup-code class", () => {
    render(<MockupCode data-testid="el">content</MockupCode>);
    const el = screen.getByTestId("el");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("mockup-code");
  });

  it("renders Line as pre with data-prefix and code", () => {
    render(
      <MockupCode>
        <MockupCode.Line data-testid="line" prefix="$">
          code
        </MockupCode.Line>
      </MockupCode>,
    );
    const el = screen.getByTestId("line");
    expect(el.tagName).toBe("PRE");
    expect(el).toHaveAttribute("data-prefix", "$");
    const code = el.querySelector("code");
    expect(code).toBeDefined();
    expect(code?.textContent).toBe("code");
  });

  it("renders Line without prefix", () => {
    render(
      <MockupCode>
        <MockupCode.Line data-testid="line">no prefix</MockupCode.Line>
      </MockupCode>,
    );
    expect(screen.getByTestId("line").tagName).toBe("PRE");
  });

  it("merges custom className", () => {
    render(
      <MockupCode data-testid="el" className="w-full">
        content
      </MockupCode>,
    );
    expect(screen.getByTestId("el").className).toContain("mockup-code");
    expect(screen.getByTestId("el").className).toContain("w-full");
  });
});

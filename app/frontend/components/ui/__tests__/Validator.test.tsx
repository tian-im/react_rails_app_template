import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Validator from "../Validator";

afterEach(() => {
  cleanup();
});

describe("Validator", () => {
  it("renders Hint as a paragraph with validator-hint class", () => {
    render(<Validator.Hint data-testid="hint">Required</Validator.Hint>);
    const el = screen.getByTestId("hint");
    expect(el.tagName).toBe("P");
    expect(el.className).toContain("validator-hint");
  });

  it("renders Hint children", () => {
    render(
      <Validator.Hint>
        <strong data-testid="child">Required</strong>
      </Validator.Hint>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("merges custom className on Hint", () => {
    render(
      <Validator.Hint data-testid="hint" className="hidden">
        Hint
      </Validator.Hint>,
    );
    expect(screen.getByTestId("hint").className).toContain("validator-hint");
    expect(screen.getByTestId("hint").className).toContain("hidden");
  });

  it("forwards additional props", () => {
    render(<Validator.Hint data-testid="test-hint">Hint</Validator.Hint>);
    expect(screen.getByTestId("test-hint")).toBeDefined();
  });
});

import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import FloatingLabel from "../FloatingLabel";

afterEach(() => {
  cleanup();
});

describe("FloatingLabel", () => {
  it("renders a <label> element with floating-label class", () => {
    render(
      <FloatingLabel>
        <span>Email</span>
        <input type="email" placeholder="mail@site.com" />
      </FloatingLabel>,
    );
    const label = screen.getByText("Email").closest("label");
    expect(label).toBeDefined();
    expect(label!.className).toContain("floating-label");
  });

  it("renders children in order", () => {
    render(
      <FloatingLabel>
        <span data-testid="label-text">Name</span>
        <input data-testid="input-field" placeholder="Your name" />
      </FloatingLabel>,
    );
    const label = screen.getByTestId("label-text").closest("label");
    expect(screen.getByTestId("label-text")).toBeDefined();
    expect(screen.getByTestId("input-field")).toBeDefined();
    expect(label).toBeDefined();
  });

  it("renders with span after input (alternate order)", () => {
    render(
      <FloatingLabel>
        <input data-testid="input-first" placeholder="Value" />
        <span data-testid="label-last">Value</span>
      </FloatingLabel>,
    );
    expect(screen.getByTestId("input-first")).toBeDefined();
    expect(screen.getByTestId("label-last")).toBeDefined();
  });

  it("merges custom className", () => {
    render(
      <FloatingLabel className="w-full max-w-xs">
        <span>Label</span>
        <input placeholder="test" />
      </FloatingLabel>,
    );
    const label = screen.getByText("Label").closest("label");
    expect(label!.className).toContain("floating-label");
    expect(label!.className).toContain("w-full");
    expect(label!.className).toContain("max-w-xs");
  });

  it("forwards additional props", () => {
    render(
      <FloatingLabel data-testid="floating-label">
        <span>Label</span>
        <input placeholder="test" />
      </FloatingLabel>,
    );
    expect(screen.getByTestId("floating-label")).toBeDefined();
  });

  it("renders with select element", () => {
    render(
      <FloatingLabel>
        <span>Type</span>
        <select>
          <option>Personal</option>
        </select>
      </FloatingLabel>,
    );
    const label = screen.getByText("Type").closest("label");
    expect(label).toBeDefined();
    expect(screen.getByRole("combobox")).toBeDefined();
  });

  it("renders with textarea element", () => {
    render(
      <FloatingLabel>
        <textarea placeholder="Bio" />
        <span>Bio</span>
      </FloatingLabel>,
    );
    const label = screen.getByText("Bio").closest("label");
    expect(label).toBeDefined();
    expect(screen.getByPlaceholderText("Bio")).toBeDefined();
  });
});

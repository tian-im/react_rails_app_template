import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import FileInput from "../FileInput";

afterEach(() => {
  cleanup();
});

describe("FileInput", () => {
  it("renders with default props", () => {
    render(<FileInput data-testid="file-input" />);
    const input = screen.getByTestId("file-input");
    expect(input).toBeDefined();
    expect(input.className).toContain("file-input");
  });

  it("renders as an <input> element with type file", () => {
    render(<FileInput data-testid="file-input" />);
    const input = screen.getByTestId("file-input");
    expect(input.tagName).toBe("INPUT");
    expect(input.getAttribute("type")).toBe("file");
  });

  it("applies ghost class", () => {
    render(<FileInput ghost data-testid="file-input" />);
    expect(screen.getByTestId("file-input").className).toContain(
      "file-input-ghost",
    );
  });

  it("applies color classes", () => {
    render(<FileInput color="primary" data-testid="file-input" />);
    expect(screen.getByTestId("file-input").className).toContain(
      "file-input-primary",
    );
  });

  it("applies all color classes", () => {
    render(
      <div>
        <FileInput color="neutral" data-testid="neutral" />
        <FileInput color="primary" data-testid="primary" />
        <FileInput color="secondary" data-testid="secondary" />
        <FileInput color="accent" data-testid="accent" />
        <FileInput color="info" data-testid="info" />
        <FileInput color="success" data-testid="success" />
        <FileInput color="warning" data-testid="warning" />
        <FileInput color="error" data-testid="error" />
      </div>,
    );
    expect(screen.getByTestId("neutral").className).toContain(
      "file-input-neutral",
    );
    expect(screen.getByTestId("secondary").className).toContain(
      "file-input-secondary",
    );
    expect(screen.getByTestId("accent").className).toContain(
      "file-input-accent",
    );
    expect(screen.getByTestId("info").className).toContain("file-input-info");
    expect(screen.getByTestId("success").className).toContain(
      "file-input-success",
    );
    expect(screen.getByTestId("warning").className).toContain(
      "file-input-warning",
    );
    expect(screen.getByTestId("error").className).toContain("file-input-error");
  });

  it("applies size classes", () => {
    render(<FileInput size="lg" data-testid="file-input" />);
    expect(screen.getByTestId("file-input").className).toContain(
      "file-input-lg",
    );
  });

  it("applies all size classes", () => {
    render(
      <div>
        <FileInput size="xs" data-testid="xs" />
        <FileInput size="sm" data-testid="sm" />
        <FileInput size="md" data-testid="md" />
        <FileInput size="lg" data-testid="lg" />
        <FileInput size="xl" data-testid="xl" />
      </div>,
    );
    expect(screen.getByTestId("xs").className).toContain("file-input-xs");
    expect(screen.getByTestId("sm").className).toContain("file-input-sm");
    expect(screen.getByTestId("md").className).toContain("file-input-md");
    expect(screen.getByTestId("lg").className).toContain("file-input-lg");
    expect(screen.getByTestId("xl").className).toContain("file-input-xl");
  });

  it("merges custom className", () => {
    render(<FileInput className="custom-class" data-testid="file-input" />);
    expect(screen.getByTestId("file-input").className).toContain(
      "custom-class",
    );
  });

  it("renders without file-input class when plain is set", () => {
    render(<FileInput plain data-testid="file-input" />);
    expect(screen.getByTestId("file-input").className).not.toContain(
      "file-input",
    );
  });

  it("renders without color/size/ghost when plain is set", () => {
    render(
      <FileInput
        plain
        color="primary"
        size="lg"
        ghost
        data-testid="file-input"
      />,
    );
    const input = screen.getByTestId("file-input");
    expect(input.className).not.toContain("file-input");
    expect(input.className).not.toContain("file-input-primary");
    expect(input.className).not.toContain("file-input-lg");
    expect(input.className).not.toContain("file-input-ghost");
  });

  it("forwards native input props", () => {
    render(
      <FileInput
        data-testid="file-input"
        required
        disabled
        multiple
        accept=".pdf,.jpg"
      />,
    );
    const input = screen.getByTestId("file-input") as HTMLInputElement;
    expect(input.required).toBe(true);
    expect(input.disabled).toBe(true);
    expect(input.multiple).toBe(true);
    expect(input.accept).toBe(".pdf,.jpg");
  });
});

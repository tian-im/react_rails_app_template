import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Otp from "../Otp";

afterEach(() => {
  cleanup();
});

describe("Otp", () => {
  it("renders a label with the otp class", () => {
    render(<Otp data-testid="otp" />);
    const el = screen.getByTestId("otp");
    expect(el.tagName).toBe("LABEL");
    expect(el.className).toContain("otp");
  });

  it("renders the correct number of span children", () => {
    render(<Otp length={4} data-testid="otp" />);
    const el = screen.getByTestId("otp");
    const spans = el.querySelectorAll("span");
    expect(spans.length).toBe(4);
  });

  it("renders 6 spans for length 6", () => {
    render(<Otp length={6} data-testid="otp" />);
    const el = screen.getByTestId("otp");
    expect(el.querySelectorAll("span").length).toBe(6);
  });

  it("renders an input with the correct attributes", () => {
    render(<Otp length={4} data-testid="otp" />);
    const input = screen.getByTestId("otp").querySelector("input");
    expect(input).toBeDefined();
    expect(input).toHaveAttribute("type", "text");
    expect(input).toHaveAttribute("autocomplete", "one-time-code");
    expect(input).toHaveAttribute("inputmode", "numeric");
    expect(input).toHaveAttribute("maxlength", "4");
    expect(input).toHaveAttribute("pattern", "[0-9]{4}");
    expect(input).toBeRequired();
  });

  it("applies joined class", () => {
    render(<Otp joined data-testid="otp" />);
    expect(screen.getByTestId("otp").className).toContain("otp-joined");
  });

  it("applies size classes", () => {
    render(
      <div>
        <Otp size="xs" data-testid="xs" />
        <Otp size="sm" data-testid="sm" />
        <Otp size="md" data-testid="md" />
        <Otp size="lg" data-testid="lg" />
        <Otp size="xl" data-testid="xl" />
      </div>,
    );
    expect(screen.getByTestId("xs").className).toContain("otp-xs");
    expect(screen.getByTestId("sm").className).toContain("otp-sm");
    expect(screen.getByTestId("md").className).toContain("otp-md");
    expect(screen.getByTestId("lg").className).toContain("otp-lg");
    expect(screen.getByTestId("xl").className).toContain("otp-xl");
  });

  it("applies color classes", () => {
    render(
      <div>
        <Otp color="neutral" data-testid="neutral" />
        <Otp color="primary" data-testid="primary" />
        <Otp color="secondary" data-testid="secondary" />
        <Otp color="accent" data-testid="accent" />
        <Otp color="info" data-testid="info" />
        <Otp color="success" data-testid="success" />
        <Otp color="warning" data-testid="warning" />
        <Otp color="error" data-testid="error" />
      </div>,
    );
    expect(screen.getByTestId("neutral").className).toContain("otp-neutral");
    expect(screen.getByTestId("primary").className).toContain("otp-primary");
    expect(screen.getByTestId("secondary").className).toContain(
      "otp-secondary",
    );
    expect(screen.getByTestId("accent").className).toContain("otp-accent");
    expect(screen.getByTestId("info").className).toContain("otp-info");
    expect(screen.getByTestId("success").className).toContain("otp-success");
    expect(screen.getByTestId("warning").className).toContain("otp-warning");
    expect(screen.getByTestId("error").className).toContain("otp-error");
  });

  it("merges custom className", () => {
    render(<Otp data-testid="otp" className="my-4" />);
    const el = screen.getByTestId("otp");
    expect(el.className).toContain("otp");
    expect(el.className).toContain("my-4");
  });

  it("forwards additional input props", () => {
    render(<Otp data-testid="otp" placeholder="0000" />);
    const input = screen.getByTestId("otp").querySelector("input");
    expect(input).toHaveAttribute("placeholder", "0000");
  });
});

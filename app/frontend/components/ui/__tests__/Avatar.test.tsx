import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Avatar from "../Avatar";

afterEach(() => {
  cleanup();
});

describe("Avatar", () => {
  it("renders as a <div> with avatar class", () => {
    render(<Avatar data-testid="avatar" />);
    const el = screen.getByTestId("avatar");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("avatar");
  });

  it("applies online class", () => {
    render(<Avatar online data-testid="avatar" />);
    expect(screen.getByTestId("avatar").className).toContain("avatar-online");
  });

  it("applies offline class", () => {
    render(<Avatar offline data-testid="avatar" />);
    expect(screen.getByTestId("avatar").className).toContain("avatar-offline");
  });

  it("applies placeholder class", () => {
    render(<Avatar placeholder data-testid="avatar" />);
    expect(screen.getByTestId("avatar").className).toContain(
      "avatar-placeholder",
    );
  });

  it("renders children", () => {
    render(
      <Avatar>
        <div data-testid="child">content</div>
      </Avatar>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("merges custom className", () => {
    render(<Avatar className="mb-4" data-testid="styled" />);
    expect(screen.getByTestId("styled").className).toContain("mb-4");
  });

  it("forwards native div props", () => {
    render(<Avatar data-testid="native" aria-label="User avatar" />);
    expect(screen.getByTestId("native").getAttribute("aria-label")).toBe(
      "User avatar",
    );
  });
});

describe("Avatar.Group", () => {
  it("renders as a <div> with avatar-group class", () => {
    render(<Avatar.Group data-testid="group" />);
    const el = screen.getByTestId("group");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("avatar-group");
  });

  it("renders children", () => {
    render(
      <Avatar.Group>
        <span data-testid="child">item</span>
      </Avatar.Group>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("merges custom className", () => {
    render(<Avatar.Group className="-space-x-6" data-testid="styled" />);
    expect(screen.getByTestId("styled").className).toContain("-space-x-6");
  });
});

import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import MegaMenu from "../MegaMenu";

afterEach(() => {
  cleanup();
});

describe("MegaMenu", () => {
  it("renders a div with the megamenu class", () => {
    render(<MegaMenu data-testid="mm">content</MegaMenu>);
    const el = screen.getByTestId("mm");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("megamenu");
  });

  it("renders children", () => {
    render(
      <MegaMenu>
        <span data-testid="child">child</span>
      </MegaMenu>,
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("applies size classes", () => {
    render(
      <div>
        <MegaMenu size="xs" data-testid="xs" />
        <MegaMenu size="sm" data-testid="sm" />
        <MegaMenu size="md" data-testid="md" />
        <MegaMenu size="lg" data-testid="lg" />
        <MegaMenu size="xl" data-testid="xl" />
      </div>,
    );
    expect(screen.getByTestId("xs").className).toContain("megamenu-xs");
    expect(screen.getByTestId("sm").className).toContain("megamenu-sm");
    expect(screen.getByTestId("md").className).toContain("megamenu-md");
    expect(screen.getByTestId("lg").className).toContain("megamenu-lg");
    expect(screen.getByTestId("xl").className).toContain("megamenu-xl");
  });

  it("applies modifier classes", () => {
    render(
      <div>
        <MegaMenu wide data-testid="wide" />
        <MegaMenu full data-testid="full" />
        <MegaMenu vertical data-testid="vertical" />
      </div>,
    );
    expect(screen.getByTestId("wide").className).toContain("megamenu-wide");
    expect(screen.getByTestId("full").className).toContain("megamenu-full");
    expect(screen.getByTestId("vertical").className).toContain(
      "megamenu-vertical",
    );
  });

  it("renders Active with megamenu-active class", () => {
    render(
      <MegaMenu>
        <MegaMenu.Active data-testid="active" />
      </MegaMenu>,
    );
    const el = screen.getByTestId("active");
    expect(el.tagName).toBe("SPAN");
    expect(el.className).toContain("megamenu-active");
  });

  it("renders Tab with popoverTarget attribute", () => {
    render(
      <MegaMenu>
        <MegaMenu.Tab data-testid="tab" target="panel1">
          Click
        </MegaMenu.Tab>
      </MegaMenu>,
    );
    const el = screen.getByTestId("tab");
    expect(el.tagName).toBe("BUTTON");
    expect(el).toHaveAttribute("popovertarget", "panel1");
  });

  it("renders Panel with id and popover attribute", () => {
    render(
      <MegaMenu>
        <MegaMenu.Panel data-testid="panel" id="panel1">
          content
        </MegaMenu.Panel>
      </MegaMenu>,
    );
    const el = screen.getByTestId("panel");
    expect(el.tagName).toBe("DIV");
    expect(el).toHaveAttribute("id", "panel1");
    expect(el).toHaveAttribute("popover");
  });

  it("merges custom className", () => {
    render(
      <MegaMenu data-testid="mm" className="w-full p-2">
        content
      </MegaMenu>,
    );
    expect(screen.getByTestId("mm").className).toContain("megamenu");
    expect(screen.getByTestId("mm").className).toContain("w-full");
    expect(screen.getByTestId("mm").className).toContain("p-2");
  });

  it("forwards additional props", () => {
    render(<MegaMenu data-testid="test-mm">content</MegaMenu>);
    expect(screen.getByTestId("test-mm")).toBeDefined();
  });
});

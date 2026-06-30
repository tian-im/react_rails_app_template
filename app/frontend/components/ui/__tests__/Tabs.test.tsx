import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Tabs from "../Tabs";

afterEach(() => {
  cleanup();
});

describe("Tabs", () => {
  it("renders a div with tabs class", () => {
    render(
      <Tabs data-testid="tabs">
        <Tabs.Tab>Tab 1</Tabs.Tab>
      </Tabs>,
    );
    const el = screen.getByTestId("tabs");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("tabs");
  });

  it("applies box style", () => {
    render(
      <Tabs data-testid="tabs" variant="box">
        <Tabs.Tab>Tab 1</Tabs.Tab>
      </Tabs>,
    );
    expect(screen.getByTestId("tabs").className).toContain("tabs-box");
  });

  it("applies border style", () => {
    render(
      <Tabs data-testid="tabs" variant="border">
        <Tabs.Tab>Tab 1</Tabs.Tab>
      </Tabs>,
    );
    expect(screen.getByTestId("tabs").className).toContain("tabs-border");
  });

  it("applies lift style", () => {
    render(
      <Tabs data-testid="tabs" variant="lift">
        <Tabs.Tab>Tab 1</Tabs.Tab>
      </Tabs>,
    );
    expect(screen.getByTestId("tabs").className).toContain("tabs-lift");
  });

  it("applies size classes", () => {
    render(
      <Tabs data-testid="tabs" size="xs">
        <Tabs.Tab>Tab 1</Tabs.Tab>
      </Tabs>,
    );
    expect(screen.getByTestId("tabs").className).toContain("tabs-xs");
  });

  it("applies tabs-bottom", () => {
    render(
      <Tabs data-testid="tabs" bottom>
        <Tabs.Tab>Tab 1</Tabs.Tab>
      </Tabs>,
    );
    expect(screen.getByTestId("tabs").className).toContain("tabs-bottom");
  });

  it("renders Tab as button with tab class", () => {
    render(
      <Tabs>
        <Tabs.Tab data-testid="tab">Tab 1</Tabs.Tab>
      </Tabs>,
    );
    const el = screen.getByTestId("tab");
    expect(el.tagName).toBe("BUTTON");
    expect(el.className).toContain("tab");
  });

  it("applies tab-active", () => {
    render(
      <Tabs>
        <Tabs.Tab data-testid="tab" active>
          Tab 2
        </Tabs.Tab>
      </Tabs>,
    );
    expect(screen.getByTestId("tab").className).toContain("tab-active");
  });

  it("applies tab-disabled and disables the button", () => {
    render(
      <Tabs>
        <Tabs.Tab data-testid="tab" disabled>
          Tab 3
        </Tabs.Tab>
      </Tabs>,
    );
    const el = screen.getByTestId("tab");
    expect(el.className).toContain("tab-disabled");
    expect(el).toBeDisabled();
  });

  it("renders Content with tab-content class", () => {
    render(
      <Tabs>
        <Tabs.Content data-testid="content">Content 1</Tabs.Content>
      </Tabs>,
    );
    const el = screen.getByTestId("content");
    expect(el.className).toContain("tab-content");
  });

  it("renders with radio input as child", () => {
    render(
      <Tabs data-testid="tabs">
        <input
          type="radio"
          data-testid="radio"
          className="tab"
          aria-label="Tab 1"
        />
        <Tabs.Content>Content 1</Tabs.Content>
      </Tabs>,
    );
    const radio = screen.getByTestId("radio") as HTMLInputElement;
    expect(radio.type).toBe("radio");
    expect(radio.className).toContain("tab");
  });

  it("merges custom className on container", () => {
    render(
      <Tabs data-testid="tabs" className="w-full">
        <Tabs.Tab>Tab</Tabs.Tab>
      </Tabs>,
    );
    expect(screen.getByTestId("tabs").className).toContain("w-full");
  });

  it("merges custom className on Tab and Content", () => {
    render(
      <Tabs>
        <Tabs.Tab data-testid="tab" className="z-1">
          Tab
        </Tabs.Tab>
        <Tabs.Content data-testid="content" className="p-6">
          Content
        </Tabs.Content>
      </Tabs>,
    );
    expect(screen.getByTestId("tab").className).toContain("z-1");
    expect(screen.getByTestId("content").className).toContain("p-6");
  });
});

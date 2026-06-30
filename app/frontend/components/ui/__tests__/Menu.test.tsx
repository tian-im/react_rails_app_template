import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Menu from "../Menu";

afterEach(() => {
  cleanup();
});

describe("Menu", () => {
  it("renders a ul with menu class", () => {
    render(
      <Menu data-testid="menu">
        <li>
          <button>Item</button>
        </li>
      </Menu>,
    );
    const el = screen.getByTestId("menu");
    expect(el.tagName).toBe("UL");
    expect(el.className).toContain("menu");
  });

  it("applies size classes", () => {
    render(
      <Menu data-testid="menu" size="xs">
        <li>
          <button>Item</button>
        </li>
      </Menu>,
    );
    expect(screen.getByTestId("menu").className).toContain("menu-xs");
  });

  it("applies menu-horizontal", () => {
    render(
      <Menu data-testid="menu" horizontal>
        <li>
          <button>Item</button>
        </li>
      </Menu>,
    );
    expect(screen.getByTestId("menu").className).toContain("menu-horizontal");
  });

  it("renders Title with menu-title class", () => {
    render(
      <Menu>
        <Menu.Title data-testid="title">Title</Menu.Title>
      </Menu>,
    );
    const el = screen.getByTestId("title");
    expect(el.tagName).toBe("LI");
    expect(el.className).toContain("menu-title");
  });

  it("renders Item as li", () => {
    render(
      <Menu>
        <Menu.Item data-testid="item">
          <button>Item</button>
        </Menu.Item>
      </Menu>,
    );
    const el = screen.getByTestId("item");
    expect(el.tagName).toBe("LI");
  });

  it("applies menu-disabled to Item", () => {
    render(
      <Menu>
        <Menu.Item data-testid="item" disabled>
          <button disabled>Item</button>
        </Menu.Item>
      </Menu>,
    );
    expect(screen.getByTestId("item").className).toContain("menu-disabled");
  });

  it("applies menu-active to Item", () => {
    render(
      <Menu>
        <Menu.Item data-testid="item" active>
          <button>Active</button>
        </Menu.Item>
      </Menu>,
    );
    expect(screen.getByTestId("item").className).toContain("menu-active");
  });

  it("applies menu-focus to Item", () => {
    render(
      <Menu>
        <Menu.Item data-testid="item" focus>
          <button>Focus</button>
        </Menu.Item>
      </Menu>,
    );
    expect(screen.getByTestId("item").className).toContain("menu-focus");
  });

  it("renders Dropdown with menu-dropdown class", () => {
    render(
      <Menu>
        <Menu.Dropdown data-testid="dropdown">
          <a>Sub</a>
        </Menu.Dropdown>
      </Menu>,
    );
    const el = screen.getByTestId("dropdown");
    expect(el.tagName).toBe("LI");
    expect(el.className).toContain("menu-dropdown");
  });

  it("renders DropdownToggle with menu-dropdown-toggle class", () => {
    render(
      <Menu>
        <Menu.Dropdown>
          <Menu.DropdownToggle data-testid="toggle">Open</Menu.DropdownToggle>
        </Menu.Dropdown>
      </Menu>,
    );
    const el = screen.getByTestId("toggle");
    expect(el.className).toContain("menu-dropdown-toggle");
  });

  it("applies menu-dropdown-show to Dropdown when show is true", () => {
    render(
      <Menu>
        <Menu.Dropdown data-testid="dropdown" show>
          <a>Sub</a>
        </Menu.Dropdown>
      </Menu>,
    );
    expect(screen.getByTestId("dropdown").className).toContain(
      "menu-dropdown-show",
    );
  });

  it("renders nested submenu structure", () => {
    render(
      <Menu data-testid="menu">
        <li>
          <button>Item 1</button>
        </li>
        <li>
          <button>Parent</button>
          <ul>
            <li>
              <button>Submenu 1</button>
            </li>
            <li>
              <button>Submenu 2</button>
            </li>
          </ul>
        </li>
      </Menu>,
    );
    const el = screen.getByTestId("menu");
    expect(el.children).toHaveLength(2);
  });

  it("merges custom className", () => {
    render(
      <Menu data-testid="menu" className="bg-base-200 w-56 rounded-box">
        <li>
          <button>Item</button>
        </li>
      </Menu>,
    );
    expect(screen.getByTestId("menu").className).toContain("bg-base-200");
    expect(screen.getByTestId("menu").className).toContain("w-56");
  });

  it("forwards additional props", () => {
    render(
      <Menu data-testid="menu">
        <li>
          <button>Item</button>
        </li>
      </Menu>,
    );
    expect(screen.getByTestId("menu")).toBeDefined();
  });
});

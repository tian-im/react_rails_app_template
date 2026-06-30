import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Fab from "../Fab";

afterEach(() => {
  cleanup();
});

describe("Fab", () => {
  it("renders a div with fab class", () => {
    render(
      <Fab data-testid="fab">
        <button>trigger</button>
      </Fab>,
    );
    const el = screen.getByTestId("fab");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("fab");
  });

  it("applies fab-flower class when flower prop is true", () => {
    render(
      <Fab data-testid="fab" flower>
        <button>trigger</button>
      </Fab>,
    );
    expect(screen.getByTestId("fab").className).toContain("fab-flower");
  });

  it("renders Close with fab-close class", () => {
    render(
      <Fab>
        <Fab.Close data-testid="close">close</Fab.Close>
      </Fab>,
    );
    const el = screen.getByTestId("close");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("fab-close");
  });

  it("renders MainAction with fab-main-action class", () => {
    render(
      <Fab>
        <Fab.MainAction data-testid="action">action</Fab.MainAction>
      </Fab>,
    );
    const el = screen.getByTestId("action");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("fab-main-action");
  });

  it("merges custom className on container", () => {
    render(
      <Fab data-testid="fab" className="absolute z-1">
        <button>trigger</button>
      </Fab>,
    );
    expect(screen.getByTestId("fab").className).toContain("absolute");
    expect(screen.getByTestId("fab").className).toContain("z-1");
  });

  it("merges custom className on sub-components", () => {
    render(
      <Fab>
        <Fab.Close data-testid="close" className="flex">
          close
        </Fab.Close>
        <Fab.MainAction data-testid="action" className="flex items-center">
          action
        </Fab.MainAction>
      </Fab>,
    );
    expect(screen.getByTestId("close").className).toContain("flex");
    expect(screen.getByTestId("action").className).toContain("items-center");
  });

  it("passes additional HTML attributes", () => {
    render(
      <Fab data-testid="fab" role="navigation">
        <button>trigger</button>
      </Fab>,
    );
    expect(screen.getByTestId("fab").getAttribute("role")).toBe("navigation");
  });
});

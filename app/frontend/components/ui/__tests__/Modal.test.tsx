import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Modal from "../Modal";

afterEach(() => {
  cleanup();
});

describe("Modal", () => {
  it("renders a dialog element with modal class", () => {
    render(
      <Modal data-testid="modal">
        <Modal.Box>content</Modal.Box>
      </Modal>,
    );
    const el = screen.getByTestId("modal");
    expect(el.tagName).toBe("DIALOG");
    expect(el.className).toContain("modal");
  });

  it("applies modal-open class when open prop is true", () => {
    render(
      <Modal data-testid="modal" open>
        <Modal.Box>content</Modal.Box>
      </Modal>,
    );
    expect(screen.getByTestId("modal").className).toContain("modal-open");
  });

  it("applies modal-top class", () => {
    render(
      <Modal data-testid="modal" top>
        <Modal.Box>content</Modal.Box>
      </Modal>,
    );
    expect(screen.getByTestId("modal").className).toContain("modal-top");
  });

  it("applies modal-middle class", () => {
    render(
      <Modal data-testid="modal" middle>
        <Modal.Box>content</Modal.Box>
      </Modal>,
    );
    expect(screen.getByTestId("modal").className).toContain("modal-middle");
  });

  it("applies modal-bottom class", () => {
    render(
      <Modal data-testid="modal" bottom>
        <Modal.Box>content</Modal.Box>
      </Modal>,
    );
    expect(screen.getByTestId("modal").className).toContain("modal-bottom");
  });

  it("applies modal-start class", () => {
    render(
      <Modal data-testid="modal" start>
        <Modal.Box>content</Modal.Box>
      </Modal>,
    );
    expect(screen.getByTestId("modal").className).toContain("modal-start");
  });

  it("applies modal-end class", () => {
    render(
      <Modal data-testid="modal" end>
        <Modal.Box>content</Modal.Box>
      </Modal>,
    );
    expect(screen.getByTestId("modal").className).toContain("modal-end");
  });

  it("renders Box with modal-box class", () => {
    render(
      <Modal>
        <Modal.Box data-testid="box">content</Modal.Box>
      </Modal>,
    );
    const el = screen.getByTestId("box");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("modal-box");
  });

  it("renders Action with modal-action class", () => {
    render(
      <Modal>
        <Modal.Action data-testid="action">
          <button>close</button>
        </Modal.Action>
      </Modal>,
    );
    const el = screen.getByTestId("action");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("modal-action");
  });

  it("renders Backdrop with modal-backdrop class", () => {
    render(
      <Modal>
        <Modal.Backdrop data-testid="backdrop">
          <button>close</button>
        </Modal.Backdrop>
      </Modal>,
    );
    const el = screen.getByTestId("backdrop");
    expect(el.tagName).toBe("FORM");
    expect(el.className).toContain("modal-backdrop");
    expect(el.getAttribute("method")).toBe("dialog");
  });

  it("merges custom className on container", () => {
    render(
      <Modal data-testid="modal" className="bg-base-200">
        <Modal.Box>content</Modal.Box>
      </Modal>,
    );
    expect(screen.getByTestId("modal").className).toContain("bg-base-200");
  });

  it("merges custom className on sub-components", () => {
    render(
      <Modal>
        <Modal.Box data-testid="box" className="w-11/12 max-w-5xl">
          content
        </Modal.Box>
        <Modal.Action data-testid="action" className="justify-end">
          actions
        </Modal.Action>
      </Modal>,
    );
    expect(screen.getByTestId("box").className).toContain("w-11/12");
    expect(screen.getByTestId("action").className).toContain("justify-end");
  });
});

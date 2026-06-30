import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Chat from "../Chat";

afterEach(() => {
  cleanup();
});

describe("Chat", () => {
  it("renders a div with chat class", () => {
    render(
      <Chat data-testid="chat">
        <Chat.Bubble>hello</Chat.Bubble>
      </Chat>,
    );
    const el = screen.getByTestId("chat");
    expect(el.className).toContain("chat");
    expect(el.tagName).toBe("DIV");
  });

  it('adds chat-start when placement="start" is true', () => {
    render(
      <Chat data-testid="chat" placement="start">
        <Chat.Bubble>hello</Chat.Bubble>
      </Chat>,
    );
    expect(screen.getByTestId("chat").className).toContain("chat-start");
  });

  it('adds chat-end when placement="end" is true', () => {
    render(
      <Chat data-testid="chat" placement="end">
        <Chat.Bubble>hello</Chat.Bubble>
      </Chat>,
    );
    expect(screen.getByTestId("chat").className).toContain("chat-end");
  });

  it("renders Image with chat-image class", () => {
    render(
      <Chat placement="start">
        <Chat.Image data-testid="img">
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img alt="" src="#" />
            </div>
          </div>
        </Chat.Image>
        <Chat.Bubble>hello</Chat.Bubble>
      </Chat>,
    );
    const el = screen.getByTestId("img");
    expect(el.className).toContain("chat-image");
  });

  it("renders Header with chat-header class", () => {
    render(
      <Chat placement="start">
        <Chat.Header data-testid="header">Obi-Wan</Chat.Header>
        <Chat.Bubble>hello</Chat.Bubble>
      </Chat>,
    );
    const el = screen.getByTestId("header");
    expect(el.className).toContain("chat-header");
  });

  it("renders Footer with chat-footer class", () => {
    render(
      <Chat placement="start">
        <Chat.Bubble>hello</Chat.Bubble>
        <Chat.Footer data-testid="footer">Delivered</Chat.Footer>
      </Chat>,
    );
    const el = screen.getByTestId("footer");
    expect(el.className).toContain("chat-footer");
  });

  it("renders Bubble with chat-bubble class", () => {
    render(
      <Chat placement="start">
        <Chat.Bubble data-testid="bubble">hello</Chat.Bubble>
      </Chat>,
    );
    const el = screen.getByTestId("bubble");
    expect(el.className).toContain("chat-bubble");
  });

  it("applies bubble color classes", () => {
    render(
      <Chat placement="start">
        <Chat.Bubble data-testid="bubble" color="primary">
          primary
        </Chat.Bubble>
        <Chat.Bubble data-testid="bubble-info" color="info">
          info
        </Chat.Bubble>
        <Chat.Bubble data-testid="bubble-error" color="error">
          error
        </Chat.Bubble>
      </Chat>,
    );
    expect(screen.getByTestId("bubble").className).toContain(
      "chat-bubble-primary",
    );
    expect(screen.getByTestId("bubble-info").className).toContain(
      "chat-bubble-info",
    );
    expect(screen.getByTestId("bubble-error").className).toContain(
      "chat-bubble-error",
    );
  });

  it("merges custom className on container", () => {
    render(
      <Chat data-testid="chat" placement="start" className="w-full">
        <Chat.Bubble>hello</Chat.Bubble>
      </Chat>,
    );
    expect(screen.getByTestId("chat").className).toContain("w-full");
  });

  it("merges custom className on sub-components", () => {
    render(
      <Chat placement="start">
        <Chat.Header data-testid="header" className="text-xs">
          Name
        </Chat.Header>
        <Chat.Bubble data-testid="bubble" className="text-lg">
          big
        </Chat.Bubble>
      </Chat>,
    );
    expect(screen.getByTestId("header").className).toContain("text-xs");
    expect(screen.getByTestId("bubble").className).toContain("text-lg");
  });

  it("forwards additional props", () => {
    render(
      <Chat data-testid="chat" placement="start">
        <Chat.Bubble>hello</Chat.Bubble>
      </Chat>,
    );
    expect(screen.getByTestId("chat")).toBeDefined();
  });

  it("renders the full chat structure", () => {
    render(
      <Chat placement="start" data-testid="chat">
        <Chat.Image>image</Chat.Image>
        <Chat.Header>Obi-Wan Kenobi</Chat.Header>
        <Chat.Bubble>hello</Chat.Bubble>
        <Chat.Footer>Delivered</Chat.Footer>
      </Chat>,
    );
    const el = screen.getByTestId("chat");
    expect(el.children).toHaveLength(4);
    expect(el.children[0].className).toContain("chat-image");
    expect(el.children[1].className).toContain("chat-header");
    expect(el.children[2].className).toContain("chat-bubble");
    expect(el.children[3].className).toContain("chat-footer");
  });
});

import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Card from "../Card";

afterEach(() => {
  cleanup();
});

describe("Card", () => {
  it("renders a div with card class", () => {
    render(
      <Card data-testid="card">
        <Card.Body>content</Card.Body>
      </Card>,
    );
    const el = screen.getByTestId("card");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("card");
  });

  it("applies size classes", () => {
    render(
      <Card data-testid="card" size="xs">
        <Card.Body>content</Card.Body>
      </Card>,
    );
    expect(screen.getByTestId("card").className).toContain("card-xs");
  });

  it("applies card-border", () => {
    render(
      <Card data-testid="card" border>
        <Card.Body>content</Card.Body>
      </Card>,
    );
    expect(screen.getByTestId("card").className).toContain("card-border");
  });

  it("applies card-dash", () => {
    render(
      <Card data-testid="card" dash>
        <Card.Body>content</Card.Body>
      </Card>,
    );
    expect(screen.getByTestId("card").className).toContain("card-dash");
  });

  it("applies card-side", () => {
    render(
      <Card data-testid="card" side>
        <Card.Body>content</Card.Body>
      </Card>,
    );
    expect(screen.getByTestId("card").className).toContain("card-side");
  });

  it("applies image-full", () => {
    render(
      <Card data-testid="card" imageFull>
        <Card.Body>content</Card.Body>
      </Card>,
    );
    expect(screen.getByTestId("card").className).toContain("image-full");
  });

  it("renders Body with card-body class", () => {
    render(
      <Card>
        <Card.Body data-testid="body">content</Card.Body>
      </Card>,
    );
    const el = screen.getByTestId("body");
    expect(el.className).toContain("card-body");
  });

  it("renders Title with card-title class", () => {
    render(
      <Card>
        <Card.Body>
          <Card.Title data-testid="title">Card Title</Card.Title>
        </Card.Body>
      </Card>,
    );
    const el = screen.getByTestId("title");
    expect(el.className).toContain("card-title");
  });

  it("renders Actions with card-actions class", () => {
    render(
      <Card>
        <Card.Body>
          <Card.Actions data-testid="actions">
            <button>Buy Now</button>
          </Card.Actions>
        </Card.Body>
      </Card>,
    );
    const el = screen.getByTestId("actions");
    expect(el.className).toContain("card-actions");
  });

  it("merges custom className on container", () => {
    render(
      <Card data-testid="card" className="w-96 bg-base-100 shadow-sm">
        <Card.Body>content</Card.Body>
      </Card>,
    );
    expect(screen.getByTestId("card").className).toContain("w-96");
    expect(screen.getByTestId("card").className).toContain("bg-base-100");
  });

  it("merges custom className on sub-components", () => {
    render(
      <Card>
        <Card.Body>
          <Card.Title data-testid="title" className="text-lg">
            Title
          </Card.Title>
          <Card.Actions data-testid="actions" className="justify-end">
            actions
          </Card.Actions>
        </Card.Body>
      </Card>,
    );
    expect(screen.getByTestId("title").className).toContain("text-lg");
    expect(screen.getByTestId("actions").className).toContain("justify-end");
  });

  it("renders with figure element as child", () => {
    render(
      <Card data-testid="card">
        <figure data-testid="figure">
          <img alt="test" src="img.jpg" />
        </figure>
        <Card.Body>content</Card.Body>
      </Card>,
    );
    expect(screen.getByTestId("figure")).toBeDefined();
  });
});

import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Timeline from "../Timeline";

afterEach(() => {
  cleanup();
});

describe("Timeline", () => {
  it("renders a ul with timeline class", () => {
    render(
      <Timeline data-testid="tl">
        <Timeline.Item>item</Timeline.Item>
      </Timeline>,
    );
    const el = screen.getByTestId("tl");
    expect(el.tagName).toBe("UL");
    expect(el.className).toContain("timeline");
  });

  it("applies timeline-vertical", () => {
    render(
      <Timeline data-testid="tl" vertical>
        <Timeline.Item>item</Timeline.Item>
      </Timeline>,
    );
    expect(screen.getByTestId("tl").className).toContain("timeline-vertical");
  });

  it("applies timeline-snap-icon", () => {
    render(
      <Timeline data-testid="tl" snapIcon>
        <Timeline.Item>item</Timeline.Item>
      </Timeline>,
    );
    expect(screen.getByTestId("tl").className).toContain("timeline-snap-icon");
  });

  it("applies timeline-compact", () => {
    render(
      <Timeline data-testid="tl" compact>
        <Timeline.Item>item</Timeline.Item>
      </Timeline>,
    );
    expect(screen.getByTestId("tl").className).toContain("timeline-compact");
  });

  it("renders Item as li", () => {
    render(
      <Timeline>
        <Timeline.Item data-testid="item">content</Timeline.Item>
      </Timeline>,
    );
    const el = screen.getByTestId("item");
    expect(el.tagName).toBe("LI");
  });

  it("renders Start with timeline-start class", () => {
    render(
      <Timeline>
        <Timeline.Item>
          <Timeline.Start data-testid="start">1984</Timeline.Start>
        </Timeline.Item>
      </Timeline>,
    );
    const el = screen.getByTestId("start");
    expect(el.className).toContain("timeline-start");
  });

  it("renders Start with timeline-box", () => {
    render(
      <Timeline>
        <Timeline.Item>
          <Timeline.Start data-testid="start" box>
            content
          </Timeline.Start>
        </Timeline.Item>
      </Timeline>,
    );
    expect(screen.getByTestId("start").className).toContain("timeline-box");
  });

  it("renders Middle with timeline-middle class", () => {
    render(
      <Timeline>
        <Timeline.Item>
          <Timeline.Middle data-testid="middle">icon</Timeline.Middle>
        </Timeline.Item>
      </Timeline>,
    );
    const el = screen.getByTestId("middle");
    expect(el.className).toContain("timeline-middle");
  });

  it("renders End with timeline-end class", () => {
    render(
      <Timeline>
        <Timeline.Item>
          <Timeline.End data-testid="end">description</Timeline.End>
        </Timeline.Item>
      </Timeline>,
    );
    const el = screen.getByTestId("end");
    expect(el.className).toContain("timeline-end");
  });

  it("renders End with timeline-box", () => {
    render(
      <Timeline>
        <Timeline.Item>
          <Timeline.End data-testid="end" box>
            description
          </Timeline.End>
        </Timeline.Item>
      </Timeline>,
    );
    expect(screen.getByTestId("end").className).toContain("timeline-box");
  });

  it("merges custom className on container", () => {
    render(
      <Timeline data-testid="tl" className="w-full">
        <Timeline.Item>item</Timeline.Item>
      </Timeline>,
    );
    expect(screen.getByTestId("tl").className).toContain("w-full");
  });

  it("renders with hr as child of Item", () => {
    render(
      <Timeline>
        <Timeline.Item data-testid="item">
          <Timeline.Start>1984</Timeline.Start>
          <Timeline.Middle>icon</Timeline.Middle>
          <Timeline.End box>First Mac</Timeline.End>
          <hr data-testid="hr" />
        </Timeline.Item>
      </Timeline>,
    );
    expect(screen.getByTestId("hr")).toBeDefined();
  });
});

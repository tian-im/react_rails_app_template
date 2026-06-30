import type { Meta, StoryObj } from "@storybook/react";
import Timeline from "../Timeline";

const meta: Meta<typeof Timeline> = {
  title: "UI/Timeline",
  component: Timeline,
};

export default meta;
type Story = StoryObj<typeof Timeline>;

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className="w-5 h-5"
  >
    <path
      fillRule="evenodd"
      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
      clipRule="evenodd"
    />
  </svg>
);

const events = [
  { year: "1984", label: "First Macintosh computer" },
  { year: "1998", label: "iMac" },
  { year: "2001", label: "iPod" },
  { year: "2007", label: "iPhone" },
  { year: "2015", label: "Apple Watch" },
];

export const BothSides: Story = {
  render: () => (
    <Timeline>
      {events.map((e, i) => (
        <Timeline.Item key={e.year}>
          {i > 0 && <hr />}
          <Timeline.Start>{e.year}</Timeline.Start>
          <Timeline.Middle>
            <CheckIcon />
          </Timeline.Middle>
          <Timeline.End box>{e.label}</Timeline.End>
          {i < events.length - 1 && <hr />}
        </Timeline.Item>
      ))}
    </Timeline>
  ),
};

export const BottomSideOnly: Story = {
  render: () => (
    <Timeline>
      {events.map((e, i) => (
        <Timeline.Item key={e.year}>
          {i > 0 && <hr />}
          <Timeline.Middle>
            <CheckIcon />
          </Timeline.Middle>
          <Timeline.End box>{e.label}</Timeline.End>
          {i < events.length - 1 && <hr />}
        </Timeline.Item>
      ))}
    </Timeline>
  ),
};

export const TopSideOnly: Story = {
  render: () => (
    <Timeline>
      {events.map((e, i) => (
        <Timeline.Item key={e.year}>
          {i > 0 && <hr />}
          <Timeline.Start box>{e.label}</Timeline.Start>
          <Timeline.Middle>
            <CheckIcon />
          </Timeline.Middle>
          {i < events.length - 1 && <hr />}
        </Timeline.Item>
      ))}
    </Timeline>
  ),
};

export const DifferentSides: Story = {
  render: () => (
    <Timeline>
      <Timeline.Item>
        <Timeline.Start box>First Macintosh computer</Timeline.Start>
        <Timeline.Middle>
          <CheckIcon />
        </Timeline.Middle>
        <hr />
      </Timeline.Item>
      <Timeline.Item>
        <hr />
        <Timeline.Middle>
          <CheckIcon />
        </Timeline.Middle>
        <Timeline.End box>iMac</Timeline.End>
        <hr />
      </Timeline.Item>
      <Timeline.Item>
        <hr />
        <Timeline.Start box>iPod</Timeline.Start>
        <Timeline.Middle>
          <CheckIcon />
        </Timeline.Middle>
        <hr />
      </Timeline.Item>
      <Timeline.Item>
        <hr />
        <Timeline.Middle>
          <CheckIcon />
        </Timeline.Middle>
        <Timeline.End box>iPhone</Timeline.End>
        <hr />
      </Timeline.Item>
      <Timeline.Item>
        <hr />
        <Timeline.Start box>Apple Watch</Timeline.Start>
        <Timeline.Middle>
          <CheckIcon />
        </Timeline.Middle>
      </Timeline.Item>
    </Timeline>
  ),
};

export const ColorfulLines: Story = {
  render: () => (
    <Timeline>
      <Timeline.Item>
        <Timeline.Start box>First Macintosh computer</Timeline.Start>
        <Timeline.Middle>
          <CheckIcon />
        </Timeline.Middle>
        <hr className="bg-primary" />
      </Timeline.Item>
      <Timeline.Item>
        <hr className="bg-primary" />
        <Timeline.Middle>
          <CheckIcon />
        </Timeline.Middle>
        <Timeline.End box>iMac</Timeline.End>
        <hr className="bg-primary" />
      </Timeline.Item>
      <Timeline.Item>
        <hr className="bg-primary" />
        <Timeline.Start box>iPod</Timeline.Start>
        <Timeline.Middle>
          <CheckIcon />
        </Timeline.Middle>
        <hr />
      </Timeline.Item>
      <Timeline.Item>
        <hr />
        <Timeline.Middle>
          <CheckIcon />
        </Timeline.Middle>
        <Timeline.End box>iPhone</Timeline.End>
        <hr />
      </Timeline.Item>
      <Timeline.Item>
        <hr />
        <Timeline.Start box>Apple Watch</Timeline.Start>
        <Timeline.Middle>
          <CheckIcon />
        </Timeline.Middle>
      </Timeline.Item>
    </Timeline>
  ),
};

export const WithoutIcons: Story = {
  render: () => (
    <Timeline>
      <Timeline.Item>
        <Timeline.Start box>First Macintosh computer</Timeline.Start>
        <hr />
      </Timeline.Item>
      <Timeline.Item>
        <hr />
        <Timeline.End box>iMac</Timeline.End>
        <hr />
      </Timeline.Item>
      <Timeline.Item>
        <hr />
        <Timeline.Start box>iPod</Timeline.Start>
        <hr />
      </Timeline.Item>
      <Timeline.Item>
        <hr />
        <Timeline.End box>iPhone</Timeline.End>
        <hr />
      </Timeline.Item>
      <Timeline.Item>
        <hr />
        <Timeline.Start box>Apple Watch</Timeline.Start>
      </Timeline.Item>
    </Timeline>
  ),
};

export const VerticalBothSides: Story = {
  render: () => (
    <Timeline vertical>
      {events.map((e, i) => (
        <Timeline.Item key={e.year}>
          {i > 0 && <hr />}
          <Timeline.Start>{e.year}</Timeline.Start>
          <Timeline.Middle>
            <CheckIcon />
          </Timeline.Middle>
          <Timeline.End box>{e.label}</Timeline.End>
          {i < events.length - 1 && <hr />}
        </Timeline.Item>
      ))}
    </Timeline>
  ),
};

export const VerticalRightSide: Story = {
  render: () => (
    <Timeline vertical>
      {events.map((e, i) => (
        <Timeline.Item key={e.year}>
          {i > 0 && <hr />}
          <Timeline.Middle>
            <CheckIcon />
          </Timeline.Middle>
          <Timeline.End box>{e.label}</Timeline.End>
          {i < events.length - 1 && <hr />}
        </Timeline.Item>
      ))}
    </Timeline>
  ),
};

export const VerticalLeftSide: Story = {
  render: () => (
    <Timeline vertical>
      {events.map((e, i) => (
        <Timeline.Item key={e.year}>
          {i > 0 && <hr />}
          <Timeline.Start box>{e.label}</Timeline.Start>
          <Timeline.Middle>
            <CheckIcon />
          </Timeline.Middle>
          {i < events.length - 1 && <hr />}
        </Timeline.Item>
      ))}
    </Timeline>
  ),
};

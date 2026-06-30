import type { Meta, StoryObj } from "@storybook/react";
import Indicator from "../Indicator";

const meta: Meta<typeof Indicator> = {
  title: "UI/Indicator",
  component: Indicator,
};

export default meta;
type Story = StoryObj<typeof Indicator>;

export const StatusIndicator: Story = {
  render: () => (
    <Indicator>
      <Indicator.Item>
        <span className="status status-success" />
      </Indicator.Item>
      <div className="grid w-32 h-32 rounded bg-base-300 place-items-center">
        content
      </div>
    </Indicator>
  ),
};

export const BadgeIndicator: Story = {
  render: () => (
    <Indicator>
      <Indicator.Item>
        <span className="badge badge-primary">New</span>
      </Indicator.Item>
      <div className="grid w-32 h-32 rounded bg-base-300 place-items-center">
        content
      </div>
    </Indicator>
  ),
};

export const ForButton: Story = {
  render: () => (
    <Indicator>
      <Indicator.Item>
        <span className="badge badge-secondary">12</span>
      </Indicator.Item>
      <button className="btn">inbox</button>
    </Indicator>
  ),
};

export const ForInput: Story = {
  render: () => (
    <Indicator>
      <Indicator.Item>
        <span className="badge">Required</span>
      </Indicator.Item>
      <input
        type="text"
        placeholder="Your email address"
        className="input input-bordered"
      />
    </Indicator>
  ),
};

export const ForCard: Story = {
  render: () => (
    <Indicator>
      <Indicator.Item vertical="bottom">
        <button className="btn btn-primary">Apply</button>
      </Indicator.Item>
      <div className="border border-base-300 shadow-sm card bg-base-100">
        <div className="card-body">
          <h2 className="card-title">Job Title</h2>
          <p>Rerum reiciendis beatae tenetur excepturi</p>
        </div>
      </div>
    </Indicator>
  ),
};

export const InCenterOfImage: Story = {
  render: () => (
    <Indicator className="max-w-xs">
      <Indicator.Item horizontal="center" vertical="middle">
        <span className="badge">Only available for Pro users</span>
      </Indicator.Item>
      <div className="rounded bg-base-300 h-40 flex items-center justify-center text-base-content/50">
        Image placeholder
      </div>
    </Indicator>
  ),
};

export const AllPositions: Story = {
  render: () => (
    <div className="flex flex-wrap gap-16">
      <Indicator>
        <Indicator.Item horizontal="start" vertical="top">
          <span className="badge badge-secondary" />
        </Indicator.Item>
        <div className="grid w-24 h-24 bg-base-300 place-items-center text-xs">
          top-start
        </div>
      </Indicator>
      <Indicator>
        <Indicator.Item horizontal="center" vertical="top">
          <span className="badge badge-secondary" />
        </Indicator.Item>
        <div className="grid w-24 h-24 bg-base-300 place-items-center text-xs">
          top-center
        </div>
      </Indicator>
      <Indicator>
        <Indicator.Item>
          <span className="badge badge-secondary" />
        </Indicator.Item>
        <div className="grid w-24 h-24 bg-base-300 place-items-center text-xs">
          top-end
        </div>
      </Indicator>
      <Indicator>
        <Indicator.Item horizontal="start" vertical="middle">
          <span className="badge badge-secondary" />
        </Indicator.Item>
        <div className="grid w-24 h-24 bg-base-300 place-items-center text-xs">
          middle-start
        </div>
      </Indicator>
      <Indicator>
        <Indicator.Item horizontal="center" vertical="middle">
          <span className="badge badge-secondary" />
        </Indicator.Item>
        <div className="grid w-24 h-24 bg-base-300 place-items-center text-xs">
          middle-center
        </div>
      </Indicator>
      <Indicator>
        <Indicator.Item vertical="middle">
          <span className="badge badge-secondary" />
        </Indicator.Item>
        <div className="grid w-24 h-24 bg-base-300 place-items-center text-xs">
          middle-end
        </div>
      </Indicator>
      <Indicator>
        <Indicator.Item horizontal="start" vertical="bottom">
          <span className="badge badge-secondary" />
        </Indicator.Item>
        <div className="grid w-24 h-24 bg-base-300 place-items-center text-xs">
          bottom-start
        </div>
      </Indicator>
      <Indicator>
        <Indicator.Item horizontal="center" vertical="bottom">
          <span className="badge badge-secondary" />
        </Indicator.Item>
        <div className="grid w-24 h-24 bg-base-300 place-items-center text-xs">
          bottom-center
        </div>
      </Indicator>
      <Indicator>
        <Indicator.Item vertical="bottom">
          <span className="badge badge-secondary" />
        </Indicator.Item>
        <div className="grid w-24 h-24 bg-base-300 place-items-center text-xs">
          bottom-end
        </div>
      </Indicator>
    </div>
  ),
};

export const MultipleIndicators: Story = {
  render: () => (
    <Indicator>
      <Indicator.Item horizontal="start" vertical="top">
        <span className="badge">↖︎</span>
      </Indicator.Item>
      <Indicator.Item horizontal="center" vertical="top">
        <span className="badge">↑</span>
      </Indicator.Item>
      <Indicator.Item horizontal="end" vertical="top">
        <span className="badge">↗︎</span>
      </Indicator.Item>
      <Indicator.Item horizontal="start" vertical="middle">
        <span className="badge">←</span>
      </Indicator.Item>
      <Indicator.Item horizontal="center" vertical="middle">
        <span className="badge">●</span>
      </Indicator.Item>
      <Indicator.Item horizontal="end" vertical="middle">
        <span className="badge">→</span>
      </Indicator.Item>
      <Indicator.Item horizontal="start" vertical="bottom">
        <span className="badge">↙︎</span>
      </Indicator.Item>
      <Indicator.Item horizontal="center" vertical="bottom">
        <span className="badge">↓</span>
      </Indicator.Item>
      <Indicator.Item vertical="bottom">
        <span className="badge">↘︎</span>
      </Indicator.Item>
      <div className="grid w-60 h-32 bg-base-300 place-items-center">Box</div>
    </Indicator>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-fit">
      <legend className="fieldset-legend">Notifications</legend>
      <Indicator>
        <Indicator.Item>
          <span className="badge badge-secondary">3</span>
        </Indicator.Item>
        <button className="btn">Messages</button>
      </Indicator>
    </fieldset>
  ),
};

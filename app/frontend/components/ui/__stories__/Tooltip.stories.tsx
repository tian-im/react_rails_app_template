import type { Meta, StoryObj } from "@storybook/react";
import Tooltip from "../Tooltip";

const meta: Meta<typeof Tooltip> = {
  title: "UI/Tooltip",
  component: Tooltip,
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  render: () => (
    <div className="my-6 flex justify-center">
      <Tooltip tip="hello">
        <button className="btn">Hover me</button>
      </Tooltip>
    </div>
  ),
};

export const WithContent: Story = {
  render: () => (
    <div className="my-12 flex justify-center">
      <Tooltip>
        <Tooltip.Content>
          <div className="animate-bounce text-orange-400 -rotate-10 text-2xl font-black">
            Wow!
          </div>
        </Tooltip.Content>
        <button className="btn">Hover me</button>
      </Tooltip>
    </div>
  ),
};

export const ForceOpen: Story = {
  render: () => (
    <div className="my-6 flex justify-center">
      <Tooltip tip="hello" open>
        <button className="btn">Force open</button>
      </Tooltip>
    </div>
  ),
};

export const Top: Story = {
  render: () => (
    <div className="my-6 flex flex-wrap gap-6 justify-center">
      <Tooltip tip="hello" open align="start">
        <button className="btn">Top start</button>
      </Tooltip>
      <Tooltip tip="hello" open>
        <button className="btn">Top</button>
      </Tooltip>
      <Tooltip tip="hello" open align="end">
        <button className="btn">Top end</button>
      </Tooltip>
    </div>
  ),
};

export const Bottom: Story = {
  render: () => (
    <div className="my-6 flex flex-wrap gap-6 justify-center">
      <Tooltip tip="hello" open position="bottom" align="start">
        <button className="btn">Bottom start</button>
      </Tooltip>
      <Tooltip tip="hello" open position="bottom">
        <button className="btn">Bottom</button>
      </Tooltip>
      <Tooltip tip="hello" open position="bottom" align="end">
        <button className="btn">Bottom end</button>
      </Tooltip>
    </div>
  ),
};

export const Left: Story = {
  render: () => (
    <div className="my-6 flex flex-col gap-6 items-center">
      <Tooltip tip="hello" open position="left" align="start">
        <button className="btn">Left start</button>
      </Tooltip>
      <Tooltip tip="hello" open position="left">
        <button className="btn">Left</button>
      </Tooltip>
      <Tooltip tip="hello" open position="left" align="end">
        <button className="btn">Left end</button>
      </Tooltip>
    </div>
  ),
};

export const Right: Story = {
  render: () => (
    <div className="my-6 flex flex-col gap-6 items-end">
      <Tooltip tip="hello" open position="right" align="start">
        <button className="btn">Right start</button>
      </Tooltip>
      <Tooltip tip="hello" open position="right">
        <button className="btn">Right</button>
      </Tooltip>
      <Tooltip tip="hello" open position="right" align="end">
        <button className="btn">Right end</button>
      </Tooltip>
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="my-6 flex flex-wrap gap-4 justify-center">
      <Tooltip tip="primary" open color="primary">
        <button className="btn btn-primary">primary</button>
      </Tooltip>
      <Tooltip tip="secondary" open color="secondary">
        <button className="btn btn-secondary">secondary</button>
      </Tooltip>
      <Tooltip tip="accent" open color="accent">
        <button className="btn btn-accent">accent</button>
      </Tooltip>
      <Tooltip tip="info" open color="info">
        <button className="btn btn-info">info</button>
      </Tooltip>
      <Tooltip tip="success" open color="success">
        <button className="btn btn-success">success</button>
      </Tooltip>
      <Tooltip tip="warning" open color="warning">
        <button className="btn btn-warning">warning</button>
      </Tooltip>
      <Tooltip tip="error" open color="error">
        <button className="btn btn-error">error</button>
      </Tooltip>
    </div>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-fit">
      <legend className="fieldset-legend">Actions</legend>
      <div className="flex gap-2">
        <Tooltip tip="Edit this item">
          <button className="btn btn-square">✎</button>
        </Tooltip>
        <Tooltip tip="Delete this item" color="error">
          <button className="btn btn-square btn-error">✕</button>
        </Tooltip>
        <Tooltip tip="Share this item" color="info">
          <button className="btn btn-square btn-info">↗</button>
        </Tooltip>
      </div>
    </fieldset>
  ),
};

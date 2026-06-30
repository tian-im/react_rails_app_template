import type { Meta, StoryObj } from "@storybook/react";
import Progress from "../Progress";

const meta: Meta<typeof Progress> = {
  title: "UI/Progress",
  component: Progress,
};

export default meta;
type Story = StoryObj<typeof Progress>;

export const Default: Story = {
  args: { value: 40, max: 100, className: "w-56" },
};

export const Indeterminate: Story = {
  render: () => (
    <div className="flex flex-col gap-2 items-center">
      <Progress className="w-56" />
    </div>
  ),
};

export const Values: Story = {
  render: () => (
    <div className="flex flex-col gap-2 items-center">
      <Progress className="w-56" value={0} max={100} />
      <Progress className="w-56" value={10} max={100} />
      <Progress className="w-56" value={40} max={100} />
      <Progress className="w-56" value={70} max={100} />
      <Progress className="w-56" value={100} max={100} />
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-2 items-center">
      <Progress color="neutral" className="w-56" value={60} max={100} />
      <Progress color="primary" className="w-56" value={60} max={100} />
      <Progress color="secondary" className="w-56" value={60} max={100} />
      <Progress color="accent" className="w-56" value={60} max={100} />
      <Progress color="info" className="w-56" value={60} max={100} />
      <Progress color="success" className="w-56" value={60} max={100} />
      <Progress color="warning" className="w-56" value={60} max={100} />
      <Progress color="error" className="w-56" value={60} max={100} />
    </div>
  ),
};

export const ColorsAtZero: Story = {
  render: () => (
    <div className="flex flex-col gap-2 items-center">
      <Progress className="w-56" value={0} max={100} />
      <Progress color="neutral" className="w-56" value={0} max={100} />
      <Progress color="primary" className="w-56" value={0} max={100} />
      <Progress color="secondary" className="w-56" value={0} max={100} />
      <Progress color="accent" className="w-56" value={0} max={100} />
      <Progress color="info" className="w-56" value={0} max={100} />
      <Progress color="success" className="w-56" value={0} max={100} />
      <Progress color="warning" className="w-56" value={0} max={100} />
      <Progress color="error" className="w-56" value={0} max={100} />
    </div>
  ),
};

export const PrimaryValues: Story = {
  render: () => (
    <div className="flex flex-col gap-2 items-center">
      <Progress color="primary" className="w-56" value={0} max={100} />
      <Progress color="primary" className="w-56" value={10} max={100} />
      <Progress color="primary" className="w-56" value={40} max={100} />
      <Progress color="primary" className="w-56" value={70} max={100} />
      <Progress color="primary" className="w-56" value={100} max={100} />
    </div>
  ),
};

export const ColorsAtFull: Story = {
  render: () => (
    <div className="flex flex-col gap-2 items-center">
      <Progress className="w-56" value={100} max={100} />
      <Progress color="neutral" className="w-56" value={100} max={100} />
      <Progress color="primary" className="w-56" value={100} max={100} />
      <Progress color="secondary" className="w-56" value={100} max={100} />
      <Progress color="accent" className="w-56" value={100} max={100} />
      <Progress color="info" className="w-56" value={100} max={100} />
      <Progress color="success" className="w-56" value={100} max={100} />
      <Progress color="warning" className="w-56" value={100} max={100} />
      <Progress color="error" className="w-56" value={100} max={100} />
    </div>
  ),
};

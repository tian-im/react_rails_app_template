import type { Meta, StoryObj } from "@storybook/react";
import Range from "../Range";

const meta: Meta<typeof Range> = {
  title: "UI/Range",
  component: Range,
};

export default meta;
type Story = StoryObj<typeof Range>;

export const Default: Story = {
  args: { min: 0, max: 100, value: 40 },
};

export const WithStepsAndMeasure: Story = {
  render: () => (
    <div className="w-full max-w-xs">
      <Range min={0} max={100} value={25} step={25} />
      <div className="flex justify-between px-2.5 mt-2 text-xs">
        <span>|</span>
        <span>|</span>
        <span>|</span>
        <span>|</span>
        <span>|</span>
      </div>
      <div className="flex justify-between px-2.5 mt-2 text-xs">
        <span>1</span>
        <span>2</span>
        <span>3</span>
        <span>4</span>
        <span>5</span>
      </div>
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-xs">
      <Range min={0} max={100} value={40} />
      <Range color="neutral" min={0} max={100} value={40} />
      <Range color="primary" min={0} max={100} value={40} />
      <Range color="secondary" min={0} max={100} value={40} />
      <Range color="accent" min={0} max={100} value={40} />
      <Range color="info" min={0} max={100} value={40} />
      <Range color="success" min={0} max={100} value={40} />
      <Range color="warning" min={0} max={100} value={40} />
      <Range color="error" min={0} max={100} value={40} />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-xs">
      <Range size="xs" min={0} max={100} value={30} />
      <Range size="sm" min={0} max={100} value={40} />
      <Range size="md" min={0} max={100} value={50} />
      <Range size="lg" min={0} max={100} value={60} />
      <Range size="xl" min={0} max={100} value={70} />
    </div>
  ),
};

export const Vertical: Story = {
  args: { vertical: true, min: 0, max: 100, value: 40 },
};

export const CustomColor: Story = {
  args: {
    min: 0,
    max: 100,
    value: 40,
    className:
      "text-blue-300 [--range-bg:orange] [--range-thumb:blue] [--range-fill:0]",
  },
};

export const Disabled: Story = {
  args: { disabled: true, min: 0, max: 100, value: 40 },
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-80">
      <legend className="fieldset-legend">Volume</legend>
      <Range min={0} max={100} value={60} />
      <p className="label">Set your preferred volume level</p>
    </fieldset>
  ),
};

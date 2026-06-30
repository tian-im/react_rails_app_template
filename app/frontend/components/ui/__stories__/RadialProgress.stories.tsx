import type { Meta, StoryObj } from "@storybook/react";
import RadialProgress from "../RadialProgress";

const meta: Meta<typeof RadialProgress> = {
  title: "UI/RadialProgress",
  component: RadialProgress,
};

export default meta;
type Story = StoryObj<typeof RadialProgress>;

export const Default: Story = {
  args: { value: 70 },
};

export const DifferentValues: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      <RadialProgress value={0} />
      <RadialProgress value={20} />
      <RadialProgress value={60} />
      <RadialProgress value={80} />
      <RadialProgress value={100} />
    </div>
  ),
};

export const CustomColor: Story = {
  args: { value: 70, className: "text-primary" },
};

export const WithBackgroundAndBorder: Story = {
  args: {
    value: 70,
    className: "bg-primary text-primary-content border-4 border-primary",
  },
};

export const CustomSizeAndThickness: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      <RadialProgress value={70} size="12rem" thickness="2px" />
      <RadialProgress value={70} size="12rem" thickness="2rem" />
    </div>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-fit">
      <legend className="fieldset-legend">Progress</legend>
      <RadialProgress value={85} className="text-secondary" />
    </fieldset>
  ),
};

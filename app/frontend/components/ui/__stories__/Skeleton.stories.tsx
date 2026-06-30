import type { Meta, StoryObj } from "@storybook/react";
import Skeleton from "../Skeleton";

const meta: Meta<typeof Skeleton> = {
  title: "UI/Skeleton",
  component: Skeleton,
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {
  args: { className: "w-32 h-32" },
};

export const CircleWithContent: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-52">
      <div className="flex gap-4 items-center">
        <Skeleton className="w-16 h-16 rounded-full shrink-0" />
        <div className="flex flex-col gap-4">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-28" />
        </div>
      </div>
      <Skeleton className="h-32 w-full" />
    </div>
  ),
};

export const RectangleWithContent: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-52">
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
    </div>
  ),
};

export const SkeletonText: Story = {
  args: { as: "span", text: true, children: "AI is thinking harder..." },
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-64">
      <legend className="fieldset-legend">Loading Profile</legend>
      <div className="flex gap-4 items-center mb-4">
        <Skeleton className="w-12 h-12 rounded-full shrink-0" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-3 w-32" />
        </div>
      </div>
      <Skeleton className="h-20 w-full" />
    </fieldset>
  ),
};

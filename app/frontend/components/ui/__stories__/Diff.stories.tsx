import type { Meta, StoryObj } from "@storybook/react";
import Diff from "../Diff";

const meta: Meta<typeof Diff> = {
  title: "UI/Diff",
  component: Diff,
};

export default meta;
type Story = StoryObj<typeof Diff>;

export const ImageDiff: Story = {
  render: () => (
    <Diff className="aspect-16/9 rounded-field" tabIndex={0}>
      <Diff.Item1 role="img" tabIndex={0}>
        <img
          alt="daisy"
          src="https://img.daisyui.com/images/stock/photo-1560717789-0ac7c58ac90a.webp"
        />
      </Diff.Item1>
      <Diff.Item2 role="img">
        <img
          alt="daisy"
          src="https://img.daisyui.com/images/stock/photo-1560717789-0ac7c58ac90a-blur.webp"
        />
      </Diff.Item2>
      <Diff.Resizer />
    </Diff>
  ),
};

export const TextDiff: Story = {
  render: () => (
    <Diff className="aspect-16/9 rounded-field" tabIndex={0}>
      <Diff.Item1 role="img" tabIndex={0}>
        <div className="bg-primary text-primary-content text-4xl lg:text-9xl font-black grid place-content-center h-full">
          DAISY
        </div>
      </Diff.Item1>
      <Diff.Item2 role="img">
        <div className="bg-base-200 text-4xl lg:text-9xl font-black grid place-content-center h-full">
          DAISY
        </div>
      </Diff.Item2>
      <Diff.Resizer />
    </Diff>
  ),
};

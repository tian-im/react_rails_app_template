import type { Meta, StoryObj } from "@storybook/react";
import MockupCode from "../MockupCode";

const meta: Meta<typeof MockupCode> = {
  title: "UI/MockupCode",
  component: MockupCode,
};

export default meta;
type Story = StoryObj<typeof MockupCode>;

export const SingleLine: Story = {
  render: () => (
    <MockupCode className="w-full">
      <MockupCode.Line prefix="$">npm i daisyui</MockupCode.Line>
    </MockupCode>
  ),
};

export const MultiLine: Story = {
  render: () => (
    <MockupCode className="w-full">
      <MockupCode.Line prefix="$">npm i daisyui</MockupCode.Line>
      <MockupCode.Line prefix=">" className="text-warning">
        installing...
      </MockupCode.Line>
      <MockupCode.Line prefix=">" className="text-success">
        Done!
      </MockupCode.Line>
    </MockupCode>
  ),
};

export const HighlightedLine: Story = {
  render: () => (
    <MockupCode className="w-full">
      <MockupCode.Line prefix="1">npm i daisyui</MockupCode.Line>
      <MockupCode.Line prefix="2">installing...</MockupCode.Line>
      <MockupCode.Line prefix="3" className="bg-warning text-warning-content">
        Error!
      </MockupCode.Line>
    </MockupCode>
  ),
};

export const LongLine: Story = {
  render: () => (
    <MockupCode className="w-full">
      <MockupCode.Line prefix="~">
        Magnam dolore beatae necessitatibus nemopsum itaque sit. Et porro quae
        qui et et dolore ratione.
      </MockupCode.Line>
    </MockupCode>
  ),
};

export const WithoutPrefix: Story = {
  render: () => (
    <MockupCode className="w-full">
      <MockupCode.Line>without prefix</MockupCode.Line>
    </MockupCode>
  ),
};

export const WithColor: Story = {
  render: () => (
    <MockupCode className="bg-primary text-primary-content w-full">
      <MockupCode.Line>can be any color!</MockupCode.Line>
    </MockupCode>
  ),
};

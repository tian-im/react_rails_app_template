import type { Meta, StoryObj } from "@storybook/react";
import MockupWindow from "../MockupWindow";

const meta: Meta<typeof MockupWindow> = {
  title: "UI/MockupWindow",
  component: MockupWindow,
};

export default meta;
type Story = StoryObj<typeof MockupWindow>;

export const WithBorder: Story = {
  render: () => (
    <MockupWindow className="border border-base-300 w-full">
      <div className="grid place-content-center border-t border-base-300 h-80">
        Hello!
      </div>
    </MockupWindow>
  ),
};

export const WithBackground: Story = {
  render: () => (
    <MockupWindow className="bg-base-100 border border-base-300 w-full">
      <div className="grid place-content-center h-80">Hello!</div>
    </MockupWindow>
  ),
};

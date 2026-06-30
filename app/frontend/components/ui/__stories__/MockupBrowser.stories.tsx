import type { Meta, StoryObj } from "@storybook/react";
import MockupBrowser from "../MockupBrowser";

const meta: Meta<typeof MockupBrowser> = {
  title: "UI/MockupBrowser",
  component: MockupBrowser,
};

export default meta;
type Story = StoryObj<typeof MockupBrowser>;

export const WithBorder: Story = {
  render: () => (
    <MockupBrowser className="border border-base-300 w-full">
      <MockupBrowser.Toolbar>
        <div className="input">https://daisyui.com</div>
      </MockupBrowser.Toolbar>
      <div className="grid place-content-center border-t border-base-300 h-80">
        Hello!
      </div>
    </MockupBrowser>
  ),
};

export const WithBackground: Story = {
  render: () => (
    <MockupBrowser className="bg-base-100 w-full border border-base-300">
      <MockupBrowser.Toolbar>
        <div className="input">https://daisyui.com</div>
      </MockupBrowser.Toolbar>
      <div className="grid place-content-center h-80">Hello!</div>
    </MockupBrowser>
  ),
};

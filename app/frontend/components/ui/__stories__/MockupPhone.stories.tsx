import type { Meta, StoryObj } from "@storybook/react";
import MockupPhone from "../MockupPhone";

const meta: Meta<typeof MockupPhone> = {
  title: "UI/MockupPhone",
  component: MockupPhone,
};

export default meta;
type Story = StoryObj<typeof MockupPhone>;

export const Default: Story = {
  render: () => (
    <MockupPhone>
      <MockupPhone.Camera />
      <MockupPhone.Display className="text-white bg-neutral-900 grid place-content-center">
        It's Glowtime.
      </MockupPhone.Display>
    </MockupPhone>
  ),
};

export const WithColorAndWallpaper: Story = {
  render: () => (
    <MockupPhone className="border-[#ff8938]">
      <MockupPhone.Camera />
      <MockupPhone.Display>
        <img
          alt="wallpaper"
          src="https://img.daisyui.com/images/stock/453966.webp?1"
        />
      </MockupPhone.Display>
    </MockupPhone>
  ),
};

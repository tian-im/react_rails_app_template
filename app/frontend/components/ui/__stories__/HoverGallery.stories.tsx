import type { Meta, StoryObj } from "@storybook/react";
import HoverGallery from "../HoverGallery";

const meta: Meta<typeof HoverGallery> = {
  title: "UI/HoverGallery",
  component: HoverGallery,
};

export default meta;
type Story = StoryObj<typeof HoverGallery>;

export const Default: Story = {
  render: () => (
    <HoverGallery className="max-w-60">
      <img
        src="https://img.daisyui.com/images/stock/daisyui-hat-1.webp"
        alt="Hat 1"
      />
      <img
        src="https://img.daisyui.com/images/stock/daisyui-hat-2.webp"
        alt="Hat 2"
      />
      <img
        src="https://img.daisyui.com/images/stock/daisyui-hat-3.webp"
        alt="Hat 3"
      />
      <img
        src="https://img.daisyui.com/images/stock/daisyui-hat-4.webp"
        alt="Hat 4"
      />
    </HoverGallery>
  ),
};

export const InCard: Story = {
  render: () => (
    <div className="card card-sm bg-base-200 max-w-60 shadow">
      <HoverGallery>
        <img
          src="https://img.daisyui.com/images/stock/daisyui-hat-1.webp"
          alt="Hat 1"
        />
        <img
          src="https://img.daisyui.com/images/stock/daisyui-hat-2.webp"
          alt="Hat 2"
        />
        <img
          src="https://img.daisyui.com/images/stock/daisyui-hat-3.webp"
          alt="Hat 3"
        />
        <img
          src="https://img.daisyui.com/images/stock/daisyui-hat-4.webp"
          alt="Hat 4"
        />
      </HoverGallery>
      <div className="card-body">
        <h2 className="card-title flex justify-between">
          daisyUI Hat
          <span className="font-normal">$25</span>
        </h2>
        <p>High Quality classic cap hat with stitch logo</p>
      </div>
    </div>
  ),
};

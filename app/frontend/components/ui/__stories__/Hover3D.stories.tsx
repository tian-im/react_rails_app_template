import type { Meta, StoryObj } from "@storybook/react";
import Hover3D from "../Hover3D";

const meta: Meta<typeof Hover3D> = {
  title: "UI/Hover3D",
  component: Hover3D,
};

export default meta;
type Story = StoryObj<typeof Hover3D>;

export const ImageEffect: Story = {
  render: () => (
    <Hover3D className="my-12 mx-2">
      <figure className="max-w-100 rounded-2xl">
        <img
          src="https://img.daisyui.com/images/stock/creditcard.webp"
          alt="3D card"
        />
      </figure>
    </Hover3D>
  ),
};

export const CardEffect: Story = {
  render: () => (
    <Hover3D className="my-12 mx-2 cursor-pointer">
      <div className="card w-96 bg-black text-white bg-[radial-gradient(circle_at_bottom_left,#ffffff04_35%,transparent_36%),radial-gradient(circle_at_top_right,#ffffff04_35%,transparent_36%)] bg-size-[4.95em_4.95em]">
        <div className="card-body font-mono">
          <div className="flex justify-between mb-10">
            <div className="font-bold">BANK OF LATVERIA</div>
            <div className="text-5xl opacity-10">❁</div>
          </div>
          <div className="text-lg mb-4 opacity-40">0210 8820 1150 0222</div>
          <div className="flex justify-between">
            <div>
              <div className="text-xs opacity-20">CARD HOLDER</div>
              <div>VICTOR VON D.</div>
            </div>
            <div>
              <div className="text-xs opacity-20">EXPIRES</div>
              <div>29/08</div>
            </div>
          </div>
        </div>
      </div>
    </Hover3D>
  ),
};

export const ImageGallery: Story = {
  render: () => (
    <div className="flex max-sm:flex-col gap-10 p-10 max-sm:w-70">
      <Hover3D>
        <figure className="rounded-xl">
          <img
            src="https://img.daisyui.com/images/stock/card-1.webp"
            alt="Card 1"
          />
        </figure>
      </Hover3D>
      <Hover3D>
        <figure className="rounded-xl">
          <img
            src="https://img.daisyui.com/images/stock/card-2.webp"
            alt="Card 2"
          />
        </figure>
      </Hover3D>
      <Hover3D>
        <figure className="rounded-xl">
          <img
            src="https://img.daisyui.com/images/stock/card-3.webp"
            alt="Card 3"
          />
        </figure>
      </Hover3D>
    </div>
  ),
};

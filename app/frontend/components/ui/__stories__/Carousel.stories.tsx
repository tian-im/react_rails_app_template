import type { Meta, StoryObj } from "@storybook/react";
import Carousel from "../Carousel";

const meta: Meta<typeof Carousel> = {
  title: "UI/Carousel",
  component: Carousel,
};

export default meta;
type Story = StoryObj<typeof Carousel>;

const imgUrl = (id: number) => {
  const urls = [
    "https://img.daisyui.com/images/stock/photo-1559703248-dcaaec9fab78.webp",
    "https://img.daisyui.com/images/stock/photo-1565098772267-60af42b81ef2.webp",
    "https://img.daisyui.com/images/stock/photo-1572635148818-ef6fd45eb394.webp",
    "https://img.daisyui.com/images/stock/photo-1494253109108-2e30c049369b.webp",
    "https://img.daisyui.com/images/stock/photo-1550258987-190a2d41a8ba.webp",
    "https://img.daisyui.com/images/stock/photo-1559181567-c3190ca9959b.webp",
    "https://img.daisyui.com/images/stock/photo-1601004890684-d8cbf643f5f2.webp",
  ];
  return urls[id % urls.length];
};

function imageItems(count = 7) {
  return Array.from({ length: count }, (_, i) => (
    <Carousel.Item key={i}>
      <img src={imgUrl(i)} alt={`Slide ${i + 1}`} />
    </Carousel.Item>
  ));
}

export const SnapToStart: Story = {
  render: () => <Carousel className="rounded-box">{imageItems()}</Carousel>,
};

export const SnapToCenter: Story = {
  render: () => (
    <Carousel snap="center" className="rounded-box">
      {imageItems()}
    </Carousel>
  ),
};

export const SnapToEnd: Story = {
  render: () => (
    <Carousel snap="end" className="rounded-box">
      {imageItems()}
    </Carousel>
  ),
};

export const FullWidth: Story = {
  render: () => (
    <Carousel className="rounded-box w-64">
      {Array.from({ length: 7 }, (_, i) => (
        <Carousel.Item key={i} className="w-full">
          <img src={imgUrl(i)} className="w-full" alt={`Slide ${i + 1}`} />
        </Carousel.Item>
      ))}
    </Carousel>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Carousel vertical className="rounded-box h-96">
      {Array.from({ length: 7 }, (_, i) => (
        <Carousel.Item key={i} className="h-full">
          <img src={imgUrl(i)} alt={`Slide ${i + 1}`} />
        </Carousel.Item>
      ))}
    </Carousel>
  ),
};

export const HalfWidth: Story = {
  render: () => (
    <Carousel className="rounded-box w-96">
      {Array.from({ length: 7 }, (_, i) => (
        <Carousel.Item key={i} className="w-1/2">
          <img src={imgUrl(i)} className="w-full" alt={`Slide ${i + 1}`} />
        </Carousel.Item>
      ))}
    </Carousel>
  ),
};

export const FullBleed: Story = {
  render: () => (
    <Carousel
      snap="center"
      className="bg-neutral rounded-box max-w-md space-x-4 p-4"
    >
      {Array.from({ length: 7 }, (_, i) => (
        <Carousel.Item key={i}>
          <img src={imgUrl(i)} className="rounded-box" alt={`Slide ${i + 1}`} />
        </Carousel.Item>
      ))}
    </Carousel>
  ),
};

export const WithIndicatorButtons: Story = {
  render: () => (
    <>
      <Carousel className="w-full">
        <Carousel.Item id="item1" className="w-full">
          <img
            src="https://img.daisyui.com/images/stock/photo-1625726411847-8cbb60cc71e6.webp"
            className="w-full"
            alt="Gallery 1"
          />
        </Carousel.Item>
        <Carousel.Item id="item2" className="w-full">
          <img
            src="https://img.daisyui.com/images/stock/photo-1609621838510-5ad474b7d25d.webp"
            className="w-full"
            alt="Gallery 2"
          />
        </Carousel.Item>
        <Carousel.Item id="item3" className="w-full">
          <img
            src="https://img.daisyui.com/images/stock/photo-1414694762283-acccc27bca85.webp"
            className="w-full"
            alt="Gallery 3"
          />
        </Carousel.Item>
        <Carousel.Item id="item4" className="w-full">
          <img
            src="https://img.daisyui.com/images/stock/photo-1665553365602-b2fb8e5d1707.webp"
            className="w-full"
            alt="Gallery 4"
          />
        </Carousel.Item>
      </Carousel>
      <div className="flex w-full justify-center gap-2 py-2">
        <a href="#item1" className="btn btn-xs">
          1
        </a>
        <a href="#item2" className="btn btn-xs">
          2
        </a>
        <a href="#item3" className="btn btn-xs">
          3
        </a>
        <a href="#item4" className="btn btn-xs">
          4
        </a>
      </div>
    </>
  ),
};

export const WithNextPrevButtons: Story = {
  render: () => (
    <Carousel className="w-full">
      <Carousel.Item id="slide1" className="relative w-full">
        <img
          src="https://img.daisyui.com/images/stock/photo-1625726411847-8cbb60cc71e6.webp"
          className="w-full"
          alt="Slide 1"
        />
        <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
          <a href="#slide4" className="btn btn-circle">
            ❮
          </a>
          <a href="#slide2" className="btn btn-circle">
            ❯
          </a>
        </div>
      </Carousel.Item>
      <Carousel.Item id="slide2" className="relative w-full">
        <img
          src="https://img.daisyui.com/images/stock/photo-1609621838510-5ad474b7d25d.webp"
          className="w-full"
          alt="Slide 2"
        />
        <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
          <a href="#slide1" className="btn btn-circle">
            ❮
          </a>
          <a href="#slide3" className="btn btn-circle">
            ❯
          </a>
        </div>
      </Carousel.Item>
      <Carousel.Item id="slide3" className="relative w-full">
        <img
          src="https://img.daisyui.com/images/stock/photo-1414694762283-acccc27bca85.webp"
          className="w-full"
          alt="Slide 3"
        />
        <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
          <a href="#slide2" className="btn btn-circle">
            ❮
          </a>
          <a href="#slide4" className="btn btn-circle">
            ❯
          </a>
        </div>
      </Carousel.Item>
      <Carousel.Item id="slide4" className="relative w-full">
        <img
          src="https://img.daisyui.com/images/stock/photo-1665553365602-b2fb8e5d1707.webp"
          className="w-full"
          alt="Slide 4"
        />
        <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
          <a href="#slide3" className="btn btn-circle">
            ❮
          </a>
          <a href="#slide1" className="btn btn-circle">
            ❯
          </a>
        </div>
      </Carousel.Item>
    </Carousel>
  ),
};

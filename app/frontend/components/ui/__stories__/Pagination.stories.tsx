import type { Meta, StoryObj } from "@storybook/react";
import Pagination from "../Pagination";

const meta: Meta<typeof Pagination> = {
  title: "UI/Pagination",
  component: Pagination,
};

export default meta;
type Story = StoryObj<typeof Pagination>;

export const Default: Story = {
  render: () => (
    <Pagination>
      <button className="btn join-item">1</button>
      <button className="btn join-item btn-active">2</button>
      <button className="btn join-item">3</button>
      <button className="btn join-item">4</button>
    </Pagination>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-2 items-center">
      <Pagination>
        <button className="btn btn-xs join-item">1</button>
        <button className="btn btn-xs join-item btn-active">2</button>
        <button className="btn btn-xs join-item">3</button>
        <button className="btn btn-xs join-item">4</button>
      </Pagination>
      <Pagination>
        <button className="btn btn-sm join-item">1</button>
        <button className="btn btn-sm join-item btn-active">2</button>
        <button className="btn btn-sm join-item">3</button>
        <button className="btn btn-sm join-item">4</button>
      </Pagination>
      <Pagination>
        <button className="btn join-item">1</button>
        <button className="btn join-item btn-active">2</button>
        <button className="btn join-item">3</button>
        <button className="btn join-item">4</button>
      </Pagination>
      <Pagination>
        <button className="btn btn-lg join-item">1</button>
        <button className="btn btn-lg join-item btn-active">2</button>
        <button className="btn btn-lg join-item">3</button>
        <button className="btn btn-lg join-item">4</button>
      </Pagination>
      <Pagination>
        <button className="btn btn-xl join-item">1</button>
        <button className="btn btn-xl join-item btn-active">2</button>
        <button className="btn btn-xl join-item">3</button>
        <button className="btn btn-xl join-item">4</button>
      </Pagination>
    </div>
  ),
};

export const WithDisabled: Story = {
  render: () => (
    <Pagination>
      <button className="btn join-item">1</button>
      <button className="btn join-item">2</button>
      <button className="btn join-item btn-disabled">...</button>
      <button className="btn join-item">99</button>
      <button className="btn join-item">100</button>
    </Pagination>
  ),
};

export const ExtraSmall: Story = {
  render: () => (
    <Pagination>
      <button className="btn join-item">«</button>
      <button className="btn join-item">Page 22</button>
      <button className="btn join-item">»</button>
    </Pagination>
  ),
};

export const NextPrev: Story = {
  render: () => (
    <Pagination className="grid grid-cols-2">
      <button className="btn btn-outline join-item">Previous page</button>
      <button className="btn btn-outline join-item">Next</button>
    </Pagination>
  ),
};

export const RadioInputs: Story = {
  render: () => (
    <Pagination>
      <input
        className="btn btn-square join-item"
        type="radio"
        name="options"
        aria-label="1"
        defaultChecked
      />
      <input
        className="btn btn-square join-item"
        type="radio"
        name="options"
        aria-label="2"
      />
      <input
        className="btn btn-square join-item"
        type="radio"
        name="options"
        aria-label="3"
      />
      <input
        className="btn btn-square join-item"
        type="radio"
        name="options"
        aria-label="4"
      />
    </Pagination>
  ),
};

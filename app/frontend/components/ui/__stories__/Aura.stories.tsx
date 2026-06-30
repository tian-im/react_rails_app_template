import type { Meta, StoryObj } from "@storybook/react";
import Aura from "../Aura";

const meta: Meta<typeof Aura> = {
  title: "UI/Aura",
  component: Aura,
};

export default meta;
type Story = StoryObj<typeof Aura>;

export const Default: Story = {
  render: () => (
    <Aura>
      <div className="card bg-base-100">
        <div className="card-body">
          <p>This card has aura</p>
        </div>
      </div>
    </Aura>
  ),
};

export const AroundButton: Story = {
  render: () => (
    <Aura>
      <button className="btn">button with aura</button>
    </Aura>
  ),
};

export const Dual: Story = {
  render: () => (
    <Aura variant="dual">
      <div className="card bg-base-100">
        <div className="card-body">
          <p>This card has dual aura</p>
        </div>
      </div>
    </Aura>
  ),
};

export const Rainbow: Story = {
  render: () => (
    <Aura variant="rainbow">
      <div className="card bg-base-100">
        <div className="card-body">
          <p>This card has rainbow aura</p>
        </div>
      </div>
    </Aura>
  ),
};

export const Holo: Story = {
  render: () => (
    <Aura variant="holo">
      <div className="card bg-base-100">
        <div className="card-body">
          <p>This card has holo aura</p>
        </div>
      </div>
    </Aura>
  ),
};

export const Glow: Story = {
  render: () => (
    <Aura variant="glow">
      <div className="card bg-base-100">
        <div className="card-body">
          <p>This card has glow aura</p>
        </div>
      </div>
    </Aura>
  ),
};

export const Gold: Story = {
  render: () => (
    <Aura variant="gold">
      <div className="card bg-base-100">
        <div className="card-body">
          <p>This card has gold aura</p>
        </div>
      </div>
    </Aura>
  ),
};

export const Silver: Story = {
  render: () => (
    <Aura variant="silver">
      <div className="card bg-base-100">
        <div className="card-body">
          <p>This card has silver aura</p>
        </div>
      </div>
    </Aura>
  ),
};

export const CustomColor: Story = {
  render: () => (
    <Aura className="text-orange-600">
      <div className="card bg-base-100 text-base-content">
        <div className="card-body">
          <p>This card has custom color aura</p>
        </div>
      </div>
    </Aura>
  ),
};

export const CustomColorAndBg: Story = {
  render: () => (
    <Aura className="text-orange-600 bg-yellow-200">
      <div className="card bg-base-100 text-base-content">
        <div className="card-body">
          <p>This card has custom color and background aura</p>
        </div>
      </div>
    </Aura>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Aura size="xs">
        <button className="btn">XS</button>
      </Aura>
      <Aura size="sm">
        <button className="btn">SM</button>
      </Aura>
      <Aura>
        <button className="btn">MD</button>
      </Aura>
      <Aura size="lg">
        <button className="btn">LG</button>
      </Aura>
      <Aura size="xl">
        <button className="btn">XL</button>
      </Aura>
    </div>
  ),
};

export const CustomDuration: Story = {
  render: () => (
    <Aura variant="rainbow" className="duration-2000">
      <div className="card bg-base-100">
        <div className="card-body">
          <p>2000ms duration aura</p>
        </div>
      </div>
    </Aura>
  ),
};

export const RainbowPricingCard: Story = {
  render: () => (
    <Aura variant="rainbow">
      <div className="card w-96 bg-base-100 shadow-sm">
        <div className="card-body">
          <span className="badge badge-xs badge-warning">Most Popular</span>
          <div className="flex justify-between">
            <h2 className="text-3xl font-bold">Premium</h2>
            <span className="text-xl">$29/mo</span>
          </div>
          <ul className="mt-6 flex flex-col gap-2 text-xs">
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-4 me-2 inline-block text-success"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>High-resolution image generation</span>
            </li>
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-4 me-2 inline-block text-success"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>Customizable style templates</span>
            </li>
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-4 me-2 inline-block text-success"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>Batch processing capabilities</span>
            </li>
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-4 me-2 inline-block text-success"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>AI-driven image enhancements</span>
            </li>
            <li className="opacity-50">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-4 me-2 inline-block text-base-content/50"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span className="line-through">Seamless cloud integration</span>
            </li>
            <li className="opacity-50">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-4 me-2 inline-block text-base-content/50"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span className="line-through">
                Real-time collaboration tools
              </span>
            </li>
          </ul>
          <div className="mt-6">
            <button className="btn btn-primary btn-block">Subscribe</button>
          </div>
        </div>
      </div>
    </Aura>
  ),
};

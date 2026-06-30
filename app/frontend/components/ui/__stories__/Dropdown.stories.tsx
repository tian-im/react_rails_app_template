import type { Meta, StoryObj } from "@storybook/react";
import Dropdown from "../Dropdown";

const meta: Meta<typeof Dropdown> = {
  title: "UI/Dropdown",
  component: Dropdown,
};

export default meta;
type Story = StoryObj<typeof Dropdown>;

const menuContent = (
  <ul className="p-2 shadow-sm menu dropdown-content z-1 bg-base-100 rounded-box w-52">
    <li>
      <button>Item 1</button>
    </li>
    <li>
      <button>Item 2</button>
    </li>
  </ul>
);

export const Menu: Story = {
  render: () => (
    <Dropdown className="mb-32">
      <div tabIndex={0} role="button" className="m-1 btn">
        Click to open
      </div>
      <ul
        tabIndex={-1}
        className="p-2 shadow-sm menu dropdown-content z-1 bg-base-100 rounded-box w-52"
      >
        <li>
          <button>Item 1</button>
        </li>
        <li>
          <button>Item 2</button>
        </li>
      </ul>
    </Dropdown>
  ),
};

export const Start: Story = {
  render: () => (
    <Dropdown start className="mb-32">
      <div tabIndex={0} role="button" className="m-1 btn">
        Click ⬇️
      </div>
      {menuContent}
    </Dropdown>
  ),
};

export const Center: Story = {
  render: () => (
    <Dropdown center className="mb-32">
      <div tabIndex={0} role="button" className="m-1 btn">
        Click ⬇️
      </div>
      {menuContent}
    </Dropdown>
  ),
};

export const End: Story = {
  render: () => (
    <Dropdown end className="mb-32">
      <div tabIndex={0} role="button" className="m-1 btn">
        Click ⬇️
      </div>
      {menuContent}
    </Dropdown>
  ),
};

export const Top: Story = {
  render: () => (
    <Dropdown top className="mt-32">
      <div tabIndex={0} role="button" className="m-1 btn">
        Click ⬆️
      </div>
      {menuContent}
    </Dropdown>
  ),
};

export const Left: Story = {
  render: () => (
    <Dropdown left className="mb-16">
      <div tabIndex={0} role="button" className="m-1 btn">
        Click ⬅️
      </div>
      {menuContent}
    </Dropdown>
  ),
};

export const Right: Story = {
  render: () => (
    <Dropdown right className="mb-16">
      <div tabIndex={0} role="button" className="m-1 btn">
        Click ➡️
      </div>
      {menuContent}
    </Dropdown>
  ),
};

export const Hover: Story = {
  render: () => (
    <Dropdown hover className="mb-32">
      <div tabIndex={0} role="button" className="m-1 btn">
        Hover
      </div>
      {menuContent}
    </Dropdown>
  ),
};

export const ForceOpen: Story = {
  render: () => (
    <Dropdown open className="mb-32">
      <div tabIndex={0} role="button" className="m-1 btn">
        Button
      </div>
      {menuContent}
    </Dropdown>
  ),
};

export const ForceClose: Story = {
  render: () => (
    <Dropdown close className="mb-32">
      <div tabIndex={0} role="button" className="m-1 btn">
        Button
      </div>
      {menuContent}
    </Dropdown>
  ),
};

export const CardDropdown: Story = {
  render: () => (
    <Dropdown className="mb-32">
      <div tabIndex={0} role="button" className="m-1 btn">
        Click
      </div>
      <div
        tabIndex={0}
        className="w-64 shadow-md card card-sm dropdown-content z-1 bg-base-100"
      >
        <div className="card-body">
          <p>This is a card. You can use any element as a dropdown.</p>
        </div>
      </div>
    </Dropdown>
  ),
};

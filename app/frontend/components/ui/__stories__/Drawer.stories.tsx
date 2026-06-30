import type { Meta, StoryObj } from "@storybook/react";
import Drawer from "../Drawer";

const meta: Meta<typeof Drawer> = {
  title: "UI/Drawer",
  component: Drawer,
};

export default meta;
type Story = StoryObj<typeof Drawer>;

export const Basic: Story = {
  render: function Render() {
    return (
      <Drawer className="h-56 rounded overflow-hidden">
        <Drawer.Toggle id="drawer-1" />
        <Drawer.Content className="flex flex-col items-center justify-center">
          <label htmlFor="drawer-1" className="btn">
            Open drawer
          </label>
        </Drawer.Content>
        <Drawer.Side className="z-1002">
          <Drawer.Overlay htmlFor="drawer-1" aria-label="close sidebar" />
          <ul className="menu p-4 w-60 md:w-80 min-h-full bg-base-200">
            <li>
              <button>Sidebar Item 1</button>
            </li>
            <li>
              <button>Sidebar Item 2</button>
            </li>
          </ul>
        </Drawer.Side>
      </Drawer>
    );
  },
};

export const WithNavbar: Story = {
  render: function Render() {
    return (
      <Drawer className="h-56 rounded overflow-hidden">
        <Drawer.Toggle id="drawer-2" />
        <Drawer.Content className="flex flex-col">
          <div className="w-full navbar bg-base-300">
            <div className="flex-none lg:hidden">
              <label
                htmlFor="drawer-2"
                aria-label="open sidebar"
                className="btn btn-square btn-ghost"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="inline-block w-6 h-6 stroke-current"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </label>
            </div>
            <div className="flex-1 px-2 mx-2">Navbar Title</div>
            <div className="flex-none hidden lg:block">
              <ul className="menu menu-horizontal">
                <li>
                  <button>Navbar Item 1</button>
                </li>
                <li>
                  <button>Navbar Item 2</button>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex justify-center items-center grow">Content</div>
        </Drawer.Content>
        <Drawer.Side className="z-1002">
          <Drawer.Overlay htmlFor="drawer-2" aria-label="close sidebar" />
          <ul className="p-4 menu w-60 md:w-80 min-h-full bg-base-200">
            <li>
              <button>Sidebar Item 1</button>
            </li>
            <li>
              <button>Sidebar Item 2</button>
            </li>
          </ul>
        </Drawer.Side>
      </Drawer>
    );
  },
};

export const Responsive: Story = {
  render: function Render() {
    return (
      <Drawer className="lg:drawer-open h-56 rounded overflow-hidden">
        <Drawer.Toggle id="drawer-3" />
        <Drawer.Content className="flex flex-col items-center justify-center">
          <label htmlFor="drawer-3" className="btn lg:hidden">
            Open drawer
          </label>
        </Drawer.Content>
        <Drawer.Side className="max-lg:z-1002">
          <Drawer.Overlay htmlFor="drawer-3" aria-label="close sidebar" />
          <ul className="menu p-4 w-60 md:w-80 min-h-full bg-base-200">
            <li>
              <button>Sidebar Item 1</button>
            </li>
            <li>
              <button>Sidebar Item 2</button>
            </li>
          </ul>
        </Drawer.Side>
      </Drawer>
    );
  },
};

export const DrawerEnd: Story = {
  render: function Render() {
    return (
      <Drawer end className="h-56 rounded overflow-hidden">
        <Drawer.Toggle id="drawer-5" />
        <Drawer.Content className="flex flex-col items-center justify-center">
          <label htmlFor="drawer-5" className="btn">
            Open drawer
          </label>
        </Drawer.Content>
        <Drawer.Side className="z-1002">
          <Drawer.Overlay htmlFor="drawer-5" aria-label="close sidebar" />
          <ul className="menu p-4 w-60 md:w-80 min-h-full bg-base-200">
            <li>
              <button>Sidebar Item 1</button>
            </li>
            <li>
              <button>Sidebar Item 2</button>
            </li>
          </ul>
        </Drawer.Side>
      </Drawer>
    );
  },
};

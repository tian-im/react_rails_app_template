import type { Meta, StoryObj } from "@storybook/react";
import Dropdown from "../Dropdown";
import Navbar from "../Navbar";

const meta: Meta<typeof Navbar> = {
  title: "UI/Navbar",
  component: Navbar,
};

export default meta;
type Story = StoryObj<typeof Navbar>;

export const TitleOnly: Story = {
  render: () => (
    <Navbar className="bg-base-100 shadow-sm">
      <button className="btn btn-ghost text-xl">daisyUI</button>
    </Navbar>
  ),
};

export const TitleAndIcon: Story = {
  render: () => (
    <Navbar className="bg-base-100 shadow-sm">
      <div className="flex-1">
        <button className="btn btn-ghost text-xl">daisyUI</button>
      </div>
      <div className="flex-none">
        <button className="btn btn-square btn-ghost">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            className="inline-block w-5 h-5 stroke-current"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"
            />
          </svg>
        </button>
      </div>
    </Navbar>
  ),
};

export const IconAtStartAndEnd: Story = {
  render: () => (
    <Navbar className="bg-base-100 shadow-sm">
      <div className="flex-none">
        <button className="btn btn-square btn-ghost">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            className="inline-block w-5 h-5 stroke-current"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
      <div className="flex-1">
        <button className="btn btn-ghost text-xl">daisyUI</button>
      </div>
      <div className="flex-none">
        <button className="btn btn-square btn-ghost">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            className="inline-block w-5 h-5 stroke-current"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"
            />
          </svg>
        </button>
      </div>
    </Navbar>
  ),
};

export const WithMenuAndSubmenu: Story = {
  render: () => (
    <Navbar className="bg-base-100 mb-32 shadow-sm">
      <div className="flex-1">
        <button className="btn btn-ghost text-xl">daisyUI</button>
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal">
          <li>
            <button>Link</button>
          </li>
          <li>
            <details>
              <summary>Parent</summary>
              <ul className="p-2 bg-base-100">
                <li>
                  <button>Link 1</button>
                </li>
                <li>
                  <button>Link 2</button>
                </li>
              </ul>
            </details>
          </li>
        </ul>
      </div>
    </Navbar>
  ),
};

export const WithSearchAndDropdown: Story = {
  render: () => (
    <Navbar className="bg-base-100 mb-32 shadow-sm">
      <div className="flex-1">
        <button className="btn btn-ghost text-xl">daisyUI</button>
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Search"
          className="input input-bordered w-24 md:w-auto"
        />
        <Dropdown end>
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
          </div>
          <ul
            tabIndex={-1}
            className="mt-3 z-1 p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52"
          >
            <li>
              <button className="justify-between">
                Profile
                <span className="badge">New</span>
              </button>
            </li>
            <li>
              <button>Settings</button>
            </li>
            <li>
              <button>Logout</button>
            </li>
          </ul>
        </Dropdown>
      </div>
    </Navbar>
  ),
};

export const WithIconIndicatorAndDropdown: Story = {
  render: () => (
    <Navbar className="bg-base-100 mb-40 shadow-sm">
      <div className="flex-1">
        <button className="btn btn-ghost text-xl">daisyUI</button>
      </div>
      <div className="flex-none">
        <Dropdown end>
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <div className="indicator">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span className="badge badge-sm indicator-item">8</span>
            </div>
          </div>
          <div
            tabIndex={0}
            className="mt-3 z-1 card card-compact w-52 dropdown-content bg-base-100 shadow"
          >
            <div className="card-body">
              <span className="font-bold text-lg">8 Items</span>
              <span className="text-info">Subtotal: $999</span>
              <div className="card-actions">
                <button className="btn btn-primary btn-block">View cart</button>
              </div>
            </div>
          </div>
        </Dropdown>
        <Dropdown end>
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
          </div>
          <ul
            tabIndex={-1}
            className="mt-3 z-1 p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52"
          >
            <li>
              <button className="justify-between">
                Profile
                <span className="badge">New</span>
              </button>
            </li>
            <li>
              <button>Settings</button>
            </li>
            <li>
              <button>Logout</button>
            </li>
          </ul>
        </Dropdown>
      </div>
    </Navbar>
  ),
};

export const WithDropdownCenterLogoAndIcon: Story = {
  render: () => (
    <Navbar className="bg-base-100 mb-40 shadow-sm">
      <Navbar.Start>
        <Dropdown>
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h7"
              />
            </svg>
          </div>
          <ul
            tabIndex={-1}
            className="mt-3 z-1 p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52"
          >
            <li>
              <button>Homepage</button>
            </li>
            <li>
              <button>Portfolio</button>
            </li>
            <li>
              <button>About</button>
            </li>
          </ul>
        </Dropdown>
      </Navbar.Start>
      <Navbar.Center>
        <button className="btn btn-ghost text-xl">daisyUI</button>
      </Navbar.Center>
      <Navbar.End>
        <button className="btn btn-ghost btn-circle">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>
        <button className="btn btn-ghost btn-circle">
          <div className="indicator">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            <span className="badge badge-xs badge-primary indicator-item"></span>
          </div>
        </button>
      </Navbar.End>
    </Navbar>
  ),
};

export const Responsive: Story = {
  render: () => (
    <Navbar className="bg-base-100 mb-48 shadow-sm">
      <Navbar.Start>
        <Dropdown>
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={-1}
            className="mt-3 z-1 p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52"
          >
            <li>
              <button>Item 1</button>
            </li>
            <li>
              <button>Parent</button>
              <ul className="p-2 bg-base-100 w-40">
                <li>
                  <button>Submenu 1</button>
                </li>
                <li>
                  <button>Submenu 2</button>
                </li>
              </ul>
            </li>
            <li>
              <button>Item 3</button>
            </li>
          </ul>
        </Dropdown>
        <button className="btn btn-ghost text-xl">daisyUI</button>
      </Navbar.Start>
      <Navbar.Center className="hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <button>Item 1</button>
          </li>
          <li>
            <details>
              <summary>Parent</summary>
              <ul className="p-2 bg-base-100 w-40 z-1">
                <li>
                  <button>Submenu 1</button>
                </li>
                <li>
                  <button>Submenu 2</button>
                </li>
              </ul>
            </details>
          </li>
          <li>
            <button>Item 3</button>
          </li>
        </ul>
      </Navbar.Center>
      <Navbar.End>
        <button className="btn">Button</button>
      </Navbar.End>
    </Navbar>
  ),
};

export const ResponsiveCollapse: Story = {
  render: () => (
    <div className="max-lg:collapse bg-base-200 lg:mb-48 shadow-sm w-full rounded-md">
      <input id="navbar-collapse" className="peer hidden" type="checkbox" />
      <label
        htmlFor="navbar-collapse"
        className="fixed inset-0 hidden max-lg:peer-checked:block"
      />
      <div className="collapse-title navbar">
        <Navbar.Start>
          <label htmlFor="navbar-collapse" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </label>
          <button className="btn btn-ghost text-xl">daisyUI</button>
        </Navbar.Start>
        <Navbar.Center className="hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <button>Item 1</button>
            </li>
            <li>
              <details>
                <summary>Parent</summary>
                <ul className="p-2 bg-base-100 w-40 z-1">
                  <li>
                    <button>Submenu 1</button>
                  </li>
                  <li>
                    <button>Submenu 2</button>
                  </li>
                </ul>
              </details>
            </li>
            <li>
              <button>Item 3</button>
            </li>
          </ul>
        </Navbar.Center>
        <Navbar.End>
          <input
            type="text"
            placeholder="Search"
            className="input input-bordered w-64 lg:w-auto"
          />
        </Navbar.End>
      </div>
      <div className="collapse-content lg:hidden z-1">
        <ul className="menu">
          <li>
            <button>Item 1</button>
          </li>
          <li>
            <button>Parent</button>
            <ul>
              <li>
                <button>Submenu 1</button>
              </li>
              <li>
                <button>Submenu 2</button>
              </li>
            </ul>
          </li>
          <li>
            <button>Item 3</button>
          </li>
        </ul>
      </div>
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Navbar className="bg-neutral text-neutral-content">
        <button className="btn btn-ghost text-xl">daisyUI</button>
      </Navbar>
      <Navbar className="bg-base-300">
        <button className="btn btn-ghost text-xl">daisyUI</button>
      </Navbar>
      <Navbar className="bg-primary text-primary-content">
        <button className="btn btn-ghost text-xl">daisyUI</button>
      </Navbar>
    </div>
  ),
};

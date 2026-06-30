import type { Meta, StoryObj } from "@storybook/react";
import Dropdown from "../Dropdown";
import ThemeController from "../ThemeController";

const meta: Meta<typeof ThemeController> = {
  title: "UI/ThemeController",
  component: ThemeController,
};

export default meta;
type Story = StoryObj<typeof ThemeController>;

export const Toggle: Story = {
  render: () => <ThemeController className="toggle" value="synthwave" />,
};

export const Checkbox: Story = {
  render: () => <ThemeController className="checkbox" value="synthwave" />,
};

export const Swap: Story = {
  render: () => (
    <label className="swap swap-rotate">
      <ThemeController value="synthwave" />
      <svg
        className="swap-off fill-current w-10 h-10"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
      >
        <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
      </svg>
      <svg
        className="swap-on fill-current w-10 h-10"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
      >
        <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
      </svg>
    </label>
  ),
};

export const ToggleWithText: Story = {
  render: () => (
    <label className="flex cursor-pointer gap-2">
      <span className="label-text">Default</span>
      <ThemeController className="toggle" value="synthwave" />
      <span className="label-text">Synthwave</span>
    </label>
  ),
};

export const ToggleWithIcons: Story = {
  render: () => (
    <label className="flex cursor-pointer gap-2">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="5" />
        <path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
      </svg>
      <ThemeController className="toggle" value="synthwave" />
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </label>
  ),
};

export const ToggleWithIconsInside: Story = {
  render: () => (
    <label className="toggle text-base-content">
      <ThemeController value="synthwave" />
      <svg
        aria-label="sun"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
      >
        <g
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeWidth="2"
          fill="none"
          stroke="currentColor"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </g>
      </svg>
      <svg
        aria-label="moon"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
      >
        <g
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeWidth="2"
          fill="none"
          stroke="currentColor"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </g>
      </svg>
    </label>
  ),
};

export const RadioButtons: Story = {
  render: () => (
    <fieldset className="fieldset">
      {["Default", "Retro", "Cyberpunk", "Valentine", "Aqua"].map((theme) => (
        <label key={theme} className="flex gap-2 cursor-pointer items-center">
          <ThemeController
            type="radio"
            className="radio radio-sm"
            name="theme-radios"
            value={theme.toLowerCase()}
            defaultChecked={theme === "Default"}
          />
          {theme}
        </label>
      ))}
    </fieldset>
  ),
};

export const ButtonRadios: Story = {
  render: () => (
    <div className="join join-vertical">
      {["Default", "Retro", "Cyberpunk", "Valentine", "Aqua"].map((theme) => (
        <ThemeController
          key={theme}
          type="radio"
          className="btn join-item"
          name="theme-buttons"
          aria-label={theme}
          value={theme.toLowerCase()}
          defaultChecked={theme === "Default"}
        />
      ))}
    </div>
  ),
};

export const ToggleWithCustomColors: Story = {
  render: () => (
    <ThemeController
      className="toggle bg-blue-600 text-blue-200 border-blue-700 checked:bg-yellow-100 checked:text-yellow-600 checked:border-yellow-400"
      value="synthwave"
    />
  ),
};

export const ThemeDropdown: Story = {
  render: () => (
    <Dropdown className="mb-72">
      <div tabIndex={0} role="button" className="btn m-1">
        Theme
        <svg
          width="12px"
          height="12px"
          className="h-2 w-2 fill-current opacity-60 inline-block"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 2048 2048"
        >
          <path d="M1799 349l242 241-1017 1017L7 590l242-241 775 775 775-775z" />
        </svg>
      </div>
      <ul
        tabIndex={-1}
        className="dropdown-content z-1 p-2 shadow-2xl bg-base-300 rounded-box w-52"
      >
        {["Default", "Retro", "Cyberpunk", "Valentine", "Aqua"].map((theme) => (
          <li key={theme}>
            <ThemeController
              type="radio"
              className="w-full btn btn-sm btn-block justify-start btn-ghost"
              name="theme-dropdown"
              aria-label={theme}
              value={theme.toLowerCase()}
              defaultChecked={theme === "Default"}
            />
          </li>
        ))}
      </ul>
    </Dropdown>
  ),
};

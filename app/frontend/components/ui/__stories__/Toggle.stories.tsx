import type { Meta, StoryObj } from "@storybook/react";
import { useRef, useEffect } from "react";
import Toggle from "../Toggle";

const meta: Meta<typeof Toggle> = {
  title: "UI/Toggle",
  component: Toggle,
};

export default meta;
type Story = StoryObj<typeof Toggle>;

export const Default: Story = {
  args: { defaultChecked: true },
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Toggle defaultChecked />
      <Toggle color="neutral" defaultChecked />
      <Toggle color="primary" defaultChecked />
      <Toggle color="secondary" defaultChecked />
      <Toggle color="accent" defaultChecked />
      <Toggle color="info" defaultChecked />
      <Toggle color="success" defaultChecked />
      <Toggle color="warning" defaultChecked />
      <Toggle color="error" defaultChecked />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Toggle size="xs" defaultChecked />
      <Toggle size="sm" defaultChecked />
      <Toggle size="md" defaultChecked />
      <Toggle size="lg" defaultChecked />
      <Toggle size="xl" defaultChecked />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Toggle disabled />
      <Toggle disabled defaultChecked />
    </div>
  ),
};

export const Indeterminate: Story = {
  render: () => {
    const ref = useRef<HTMLInputElement>(null);
    useEffect(() => {
      if (ref.current) ref.current.indeterminate = true;
    }, []);
    return (
      <div className="flex flex-wrap items-center gap-4">
        <Toggle
          ref={ref}
          onClick={(e) => {
            e.preventDefault();
          }}
        />
      </div>
    );
  },
};

export const WithIcons: Story = {
  render: () => (
    <label className="toggle text-base-content">
      <Toggle plain defaultChecked />
      <svg
        aria-label="enabled"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
      >
        <g
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeWidth="4"
          fill="none"
          stroke="currentColor"
        >
          <path d="M20 6 9 17l-5-5" />
        </g>
      </svg>
      <svg
        aria-label="disabled"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </label>
  ),
};

export const CustomColors: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Toggle
        defaultChecked
        className="toggle border-indigo-600 bg-indigo-500 checked:bg-orange-400 checked:text-orange-800 checked:border-orange-500"
      />
    </div>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-64">
      <legend className="fieldset-legend">Login options</legend>
      <label className="label">
        <Toggle defaultChecked />
        <span className="ml-2">Remember me</span>
      </label>
    </fieldset>
  ),
};

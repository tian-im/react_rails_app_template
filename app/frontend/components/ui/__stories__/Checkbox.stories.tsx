import type { Meta, StoryObj } from "@storybook/react";
import { useRef, useEffect } from "react";
import Checkbox from "../Checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "UI/Checkbox",
  component: Checkbox,
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  args: { defaultChecked: true },
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-64">
      <legend className="fieldset-legend">Login options</legend>
      <label className="label">
        <Checkbox defaultChecked />
        Remember me
      </label>
    </fieldset>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Checkbox size="xs" defaultChecked />
      <Checkbox size="sm" defaultChecked />
      <Checkbox size="md" defaultChecked />
      <Checkbox size="lg" defaultChecked />
      <Checkbox size="xl" defaultChecked />
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Checkbox defaultChecked />
      <Checkbox color="primary" defaultChecked />
      <Checkbox color="secondary" defaultChecked />
      <Checkbox color="accent" defaultChecked />
      <Checkbox color="neutral" defaultChecked />
      <Checkbox color="info" defaultChecked />
      <Checkbox color="success" defaultChecked />
      <Checkbox color="warning" defaultChecked />
      <Checkbox color="error" defaultChecked />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Checkbox disabled />
      <Checkbox disabled defaultChecked />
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
      <Checkbox
        ref={ref}
        onClick={(e) => {
          e.preventDefault();
        }}
      />
    );
  },
};

export const CustomColors: Story = {
  render: () => (
    <Checkbox
      defaultChecked
      className="border-indigo-600 bg-indigo-500 checked:bg-orange-400 checked:text-orange-800 checked:border-orange-500"
    />
  ),
};

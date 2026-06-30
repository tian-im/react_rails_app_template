import type { Meta, StoryObj } from "@storybook/react";
import Radio from "../Radio";

const meta: Meta<typeof Radio> = {
  title: "UI/Radio",
  component: Radio,
};

export default meta;
type Story = StoryObj<typeof Radio>;

export const Default: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Radio name="default" defaultChecked />
      <Radio name="default" />
    </div>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-64">
      <legend className="fieldset-legend">Choose an option</legend>
      <label className="label cursor-pointer">
        <span className="label-text">Option A</span>
        <Radio name="fieldset" defaultChecked />
      </label>
      <label className="label cursor-pointer">
        <span className="label-text">Option B</span>
        <Radio name="fieldset" />
      </label>
    </fieldset>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Radio name="sizes" size="xs" defaultChecked />
      <Radio name="sizes" size="sm" defaultChecked />
      <Radio name="sizes" size="md" defaultChecked />
      <Radio name="sizes" size="lg" defaultChecked />
      <Radio name="sizes" size="xl" defaultChecked />
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Radio name="colors" defaultChecked />
      <Radio name="colors" color="neutral" defaultChecked />
      <Radio name="colors" color="primary" defaultChecked />
      <Radio name="colors" color="secondary" defaultChecked />
      <Radio name="colors" color="accent" defaultChecked />
      <Radio name="colors" color="info" defaultChecked />
      <Radio name="colors" color="success" defaultChecked />
      <Radio name="colors" color="warning" defaultChecked />
      <Radio name="colors" color="error" defaultChecked />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Radio name="disabled" disabled />
      <Radio name="disabled" disabled defaultChecked />
    </div>
  ),
};

export const CustomColors: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Radio
        name="custom"
        defaultChecked
        className="bg-red-100 border-red-300 checked:bg-red-200 checked:text-red-600 checked:border-red-600"
      />
      <Radio
        name="custom"
        defaultChecked
        className="bg-blue-100 border-blue-300 checked:bg-blue-200 checked:text-blue-600 checked:border-blue-600"
      />
    </div>
  ),
};

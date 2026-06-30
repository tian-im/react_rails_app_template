import type { Meta, StoryObj } from "@storybook/react";
import FileInput from "../FileInput";

const meta: Meta<typeof FileInput> = {
  title: "UI/FileInput",
  component: FileInput,
};

export default meta;
type Story = StoryObj<typeof FileInput>;

export const Default: Story = {};

export const Ghost: Story = {
  args: { ghost: true },
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <FileInput placeholder="Default" />
      <FileInput color="neutral" placeholder="Neutral" />
      <FileInput color="primary" placeholder="Primary" />
      <FileInput color="secondary" placeholder="Secondary" />
      <FileInput color="accent" placeholder="Accent" />
      <FileInput color="info" placeholder="Info" />
      <FileInput color="success" placeholder="Success" />
      <FileInput color="warning" placeholder="Warning" />
      <FileInput color="error" placeholder="Error" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80 items-center">
      <FileInput size="xs" />
      <FileInput size="sm" />
      <FileInput size="md" />
      <FileInput size="lg" />
      <FileInput size="xl" />
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Plain: Story = {
  args: { plain: true },
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset w-80">
      <legend className="fieldset-legend">Pick a file</legend>
      <FileInput />
      <label className="label">Max size 2MB</label>
    </fieldset>
  ),
};

import type { Meta, StoryObj } from "@storybook/react";
import Textarea from "../Textarea";

const meta: Meta<typeof Textarea> = {
  title: "UI/Textarea",
  component: Textarea,
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  args: { placeholder: "Bio" },
};

export const Ghost: Story = {
  args: { ghost: true, placeholder: "Bio" },
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset w-xs">
      <legend className="fieldset-legend">Your bio</legend>
      <Textarea className="h-24" placeholder="Bio" />
      <div className="label">Optional</div>
    </fieldset>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-xs">
      <Textarea placeholder="Default" />
      <Textarea color="neutral" placeholder="Neutral" />
      <Textarea color="primary" placeholder="Primary" />
      <Textarea color="secondary" placeholder="Secondary" />
      <Textarea color="accent" placeholder="Accent" />
      <Textarea color="info" placeholder="Info" />
      <Textarea color="success" placeholder="Success" />
      <Textarea color="warning" placeholder="Warning" />
      <Textarea color="error" placeholder="Error" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full items-center">
      <Textarea size="xs" placeholder="XSmall" />
      <Textarea size="sm" placeholder="Small" />
      <Textarea size="md" placeholder="Medium" />
      <Textarea size="lg" placeholder="Large" />
      <Textarea size="xl" placeholder="XLarge" />
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true, placeholder: "You can't touch this" },
};

export const WithDefaultValue: Story = {
  render: () => (
    <Textarea
      placeholder="Start typing..."
      defaultValue="Hello"
      className="w-xs"
    />
  ),
};

export const Plain: Story = {
  args: { plain: true, placeholder: "Plain textarea" },
};

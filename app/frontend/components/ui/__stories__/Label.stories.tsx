import type { Meta, StoryObj } from "@storybook/react";
import Label from "../Label";

const meta: Meta<typeof Label> = {
  title: "UI/Label",
  component: Label,
};

export default meta;
type Story = StoryObj<typeof Label>;

export const Default: Story = {
  args: { children: "https://" },
};

export const InsideInput: Story = {
  render: () => (
    <label className="input w-80">
      <Label>https://</Label>
      <input type="text" placeholder="URL" className="grow" />
    </label>
  ),
};

export const LabelAtEnd: Story = {
  render: () => (
    <label className="input w-80">
      <input type="text" placeholder="domain name" className="grow" />
      <Label>.com</Label>
    </label>
  ),
};

export const LabelForSelect: Story = {
  render: () => (
    <label className="select w-80">
      <Label>Type</Label>
      <select>
        <option>Personal</option>
        <option>Business</option>
      </select>
    </label>
  ),
};

export const LabelForDateInput: Story = {
  render: () => (
    <label className="input w-80">
      <Label>Publish date</Label>
      <input type="date" className="grow" />
    </label>
  ),
};

export const AsParagraph: Story = {
  args: {
    as: "p",
    children: "Optional description text",
  },
};

export const AsLabelElement: Story = {
  render: () => (
    <fieldset className="fieldset w-80">
      <legend className="fieldset-legend">Email</legend>
      <input
        type="email"
        id="email"
        className="input"
        placeholder="mail@site.com"
      />
      <Label as="label" htmlFor="email">
        We will never share your email
      </Label>
    </fieldset>
  ),
};

import type { Meta, StoryObj } from "@storybook/react";
import Select from "../Select";

const meta: Meta<typeof Select> = {
  title: "UI/Select",
  component: Select,
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {
  render: () => (
    <Select defaultValue="">
      <option disabled value="">
        Pick a color
      </option>
      <option>Crimson</option>
      <option>Amber</option>
      <option>Velvet</option>
    </Select>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <Select defaultValue="">
        <option disabled value="">
          Default
        </option>
        <option>Option 1</option>
      </Select>
      <Select color="neutral" defaultValue="">
        <option disabled value="">
          Neutral
        </option>
        <option>Option 1</option>
      </Select>
      <Select color="primary" defaultValue="">
        <option disabled value="">
          Primary
        </option>
        <option>Option 1</option>
      </Select>
      <Select color="secondary" defaultValue="">
        <option disabled value="">
          Secondary
        </option>
        <option>Option 1</option>
      </Select>
      <Select color="accent" defaultValue="">
        <option disabled value="">
          Accent
        </option>
        <option>Option 1</option>
      </Select>
      <Select color="info" defaultValue="">
        <option disabled value="">
          Info
        </option>
        <option>Option 1</option>
      </Select>
      <Select color="success" defaultValue="">
        <option disabled value="">
          Success
        </option>
        <option>Option 1</option>
      </Select>
      <Select color="warning" defaultValue="">
        <option disabled value="">
          Warning
        </option>
        <option>Option 1</option>
      </Select>
      <Select color="error" defaultValue="">
        <option disabled value="">
          Error
        </option>
        <option>Option 1</option>
      </Select>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <Select size="xs" defaultValue="">
        <option disabled value="">
          XSmall
        </option>
        <option>XSmall Apple</option>
        <option>XSmall Orange</option>
        <option>XSmall Tomato</option>
      </Select>
      <Select size="sm" defaultValue="">
        <option disabled value="">
          Small
        </option>
        <option>Small Apple</option>
        <option>Small Orange</option>
        <option>Small Tomato</option>
      </Select>
      <Select size="md" defaultValue="">
        <option disabled value="">
          Medium
        </option>
        <option>Medium Apple</option>
        <option>Medium Orange</option>
        <option>Medium Tomato</option>
      </Select>
      <Select size="lg" defaultValue="">
        <option disabled value="">
          Large
        </option>
        <option>Large Apple</option>
        <option>Large Orange</option>
        <option>Large Tomato</option>
      </Select>
      <Select size="xl" defaultValue="">
        <option disabled value="">
          XLarge
        </option>
        <option>Xlarge Apple</option>
        <option>Xlarge Orange</option>
        <option>Xlarge Tomato</option>
      </Select>
    </div>
  ),
};

export const Ghost: Story = {
  render: () => (
    <Select ghost defaultValue="">
      <option disabled value="">
        Pick a font
      </option>
      <option>Inter</option>
      <option>Poppins</option>
      <option>Raleway</option>
    </Select>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Select disabled>
      <option>You can't touch this</option>
    </Select>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset w-xs">
      <legend className="fieldset-legend">Browsers</legend>
      <Select defaultValue="">
        <option disabled value="">
          Pick a Browser
        </option>
        <option>Chrome</option>
        <option>FireFox</option>
        <option>Safari</option>
      </Select>
      <span className="label">Optional</span>
    </fieldset>
  ),
};

export const WithLabel: Story = {
  render: () => (
    <label className="w-80">
      <div className="label">
        <span className="label-text">Pick a Browser</span>
      </div>
      <Select defaultValue="">
        <option disabled value="">
          Pick a Browser
        </option>
        <option>Chrome</option>
        <option>FireFox</option>
        <option>Safari</option>
      </Select>
    </label>
  ),
};

export const Plain: Story = {
  render: () => (
    <label className="select w-80">
      <Select plain defaultValue="">
        <option disabled value="">
          Pick a browser
        </option>
        <option>Chrome</option>
        <option>FireFox</option>
        <option>Safari</option>
      </Select>
      <span className="badge badge-neutral badge-xs">Optional</span>
    </label>
  ),
};

export const CustomDropdownHeight: Story = {
  render: () => (
    <Select className="[&::picker(select)]:max-h-26" defaultValue="">
      <option disabled value="">
        Pick a color
      </option>
      <option>Crimson</option>
      <option>Amber</option>
      <option>Velvet</option>
    </Select>
  ),
};

export const NativeStyle: Story = {
  render: () => (
    <Select className="appearance-none" defaultValue="">
      <option disabled value="">
        Pick a color
      </option>
      <option>Crimson</option>
      <option>Amber</option>
      <option>Velvet</option>
    </Select>
  ),
};

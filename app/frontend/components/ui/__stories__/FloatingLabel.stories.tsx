import type { Meta, StoryObj } from "@storybook/react";
import FloatingLabel from "../FloatingLabel";

const meta: Meta<typeof FloatingLabel> = {
  title: "UI/FloatingLabel",
  component: FloatingLabel,
};

export default meta;
type Story = StoryObj<typeof FloatingLabel>;

export const Default: Story = {
  render: () => (
    <FloatingLabel className="w-full max-w-xs">
      <span>Your Email</span>
      <input
        type="email"
        placeholder="mail@site.com"
        className="input input-md"
      />
    </FloatingLabel>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="grid gap-4 w-xs">
      <FloatingLabel>
        <input
          type="text"
          placeholder="Extra Small"
          className="input input-xs"
        />
        <span>Extra Small</span>
      </FloatingLabel>
      <FloatingLabel>
        <input type="text" placeholder="Small" className="input input-sm" />
        <span>Small</span>
      </FloatingLabel>
      <FloatingLabel>
        <input type="text" placeholder="Medium" className="input input-md" />
        <span>Medium</span>
      </FloatingLabel>
      <FloatingLabel>
        <input type="text" placeholder="Large" className="input input-lg" />
        <span>Large</span>
      </FloatingLabel>
      <FloatingLabel>
        <input
          type="text"
          placeholder="Extra Large"
          className="input input-xl"
        />
        <span>Extra Large</span>
      </FloatingLabel>
    </div>
  ),
};

export const ResponsiveSize: Story = {
  render: () => (
    <div className="grid gap-4 w-xs">
      <FloatingLabel>
        <input
          type="text"
          placeholder="Input"
          className="input input-xs sm:input-sm md:input-md lg:input-lg xl:input-xl"
          value="Placeholder"
          readOnly
        />
        <span>Input</span>
      </FloatingLabel>
      <FloatingLabel>
        <textarea
          placeholder="Textarea"
          className="textarea textarea-xs sm:textarea-sm md:textarea-md lg:textarea-lg xl:textarea-xl"
          defaultValue="Placeholder"
        />
        <span>Textarea</span>
      </FloatingLabel>
      <FloatingLabel>
        <select className="select select-xs sm:select-sm md:select-md lg:select-lg xl:select-xl">
          <option disabled selected>
            Placeholder
          </option>
          <option>Option</option>
        </select>
        <span>Select</span>
      </FloatingLabel>
    </div>
  ),
};

export const WithTextarea: Story = {
  render: () => (
    <FloatingLabel className="w-full max-w-xs">
      <textarea placeholder="Bio" className="textarea textarea-md" />
      <span>Biography</span>
    </FloatingLabel>
  ),
};

export const WithSelect: Story = {
  render: () => (
    <FloatingLabel className="w-full max-w-xs">
      <select className="select select-md">
        <option disabled selected>
          Pick a category
        </option>
        <option>Technology</option>
        <option>Business</option>
      </select>
      <span>Category</span>
    </FloatingLabel>
  ),
};

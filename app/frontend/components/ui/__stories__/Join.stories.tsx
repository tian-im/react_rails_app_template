import type { Meta, StoryObj } from "@storybook/react";
import Join from "../Join";

const meta: Meta<typeof Join> = {
  title: "UI/Join",
  component: Join,
};

export default meta;
type Story = StoryObj<typeof Join>;

export const Default: Story = {
  render: () => (
    <Join>
      <Join.Item as="button" className="btn">
        Button
      </Join.Item>
      <Join.Item as="button" className="btn">
        Button
      </Join.Item>
      <Join.Item as="button" className="btn">
        Button
      </Join.Item>
    </Join>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Join vertical>
      <Join.Item as="button" className="btn">
        Button
      </Join.Item>
      <Join.Item as="button" className="btn">
        Button
      </Join.Item>
      <Join.Item as="button" className="btn">
        Button
      </Join.Item>
    </Join>
  ),
};

export const Responsive: Story = {
  render: () => (
    <Join vertical className="lg:join-horizontal">
      <Join.Item as="button" className="btn">
        Button
      </Join.Item>
      <Join.Item as="button" className="btn">
        Button
      </Join.Item>
      <Join.Item as="button" className="btn">
        Button
      </Join.Item>
    </Join>
  ),
};

export const WithExtraElements: Story = {
  render: () => (
    <Join>
      <div>
        <div>
          <Join.Item
            as="input"
            className="input w-[5.3rem] md:w-52"
            placeholder="Search"
          />
        </div>
      </div>
      <Join.Item as="select" className="select w-[5.8rem] md:w-auto">
        <option disabled selected>
          Filter
        </option>
        <option>Sci-fi</option>
        <option>Drama</option>
        <option>Action</option>
      </Join.Item>
      <div className="indicator">
        <span className="indicator-item badge badge-secondary">new</span>
        <Join.Item as="button" className="btn">
          Search
        </Join.Item>
      </div>
    </Join>
  ),
};

export const CustomBorderRadius: Story = {
  render: () => (
    <Join>
      <Join.Item
        as="input"
        className="input w-36 lg:w-52"
        placeholder="Email"
      />
      <Join.Item as="button" className="btn rounded-r-full">
        Subscribe
      </Join.Item>
    </Join>
  ),
};

export const RadioInputs: Story = {
  render: () => (
    <Join>
      <Join.Item
        as="input"
        className="btn"
        type="radio"
        name="options"
        autoComplete="off"
        aria-label="Radio 1"
      />
      <Join.Item
        as="input"
        className="btn"
        type="radio"
        name="options"
        autoComplete="off"
        aria-label="Radio 2"
      />
      <Join.Item
        as="input"
        className="btn"
        type="radio"
        name="options"
        autoComplete="off"
        aria-label="Radio 3"
      />
    </Join>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-fit">
      <legend className="fieldset-legend">Search</legend>
      <Join>
        <Join.Item as="input" className="input w-36" placeholder="Search..." />
        <Join.Item as="button" className="btn btn-primary">
          Go
        </Join.Item>
      </Join>
    </fieldset>
  ),
};

import type { Meta, StoryObj } from "@storybook/react";
import Filter from "../Filter";

const meta: Meta<typeof Filter> = {
  title: "UI/Filter",
  component: Filter,
};

export default meta;
type Story = StoryObj<typeof Filter>;

export const WithFormReset: Story = {
  render: () => (
    <Filter>
      <input className="btn btn-square" type="reset" value="×" />
      <input
        className="btn"
        type="radio"
        name="frameworks"
        autoComplete="off"
        aria-label="Svelte"
      />
      <input
        className="btn"
        type="radio"
        name="frameworks"
        autoComplete="off"
        aria-label="Vue"
      />
      <input
        className="btn"
        type="radio"
        name="frameworks"
        autoComplete="off"
        aria-label="React"
      />
    </Filter>
  ),
};

export const WithoutForm: Story = {
  render: () => (
    <Filter as="div">
      <input
        className="btn filter-reset"
        type="radio"
        name="metaframeworks"
        autoComplete="off"
        aria-label="All"
      />
      <input
        className="btn"
        type="radio"
        name="metaframeworks"
        autoComplete="off"
        aria-label="Sveltekit"
      />
      <input
        className="btn"
        type="radio"
        name="metaframeworks"
        autoComplete="off"
        aria-label="Nuxt"
      />
      <input
        className="btn"
        type="radio"
        name="metaframeworks"
        autoComplete="off"
        aria-label="Next.js"
      />
    </Filter>
  ),
};

export const WithCheckboxes: Story = {
  render: () => (
    <Filter>
      <input
        className="btn"
        type="checkbox"
        name="frameworks"
        autoComplete="off"
        aria-label="Svelte"
      />
      <input
        className="btn"
        type="checkbox"
        name="frameworks"
        autoComplete="off"
        aria-label="Vue"
      />
      <input
        className="btn"
        type="checkbox"
        name="frameworks"
        autoComplete="off"
        aria-label="React"
      />
      <input className="btn btn-square" type="reset" value="×" />
    </Filter>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-fit">
      <legend className="fieldset-legend">Choose a framework</legend>
      <Filter>
        <input className="btn btn-square" type="reset" value="×" />
        <input
          className="btn"
          type="radio"
          name="fs-fw"
          autoComplete="off"
          aria-label="Svelte"
        />
        <input
          className="btn"
          type="radio"
          name="fs-fw"
          autoComplete="off"
          aria-label="Vue"
        />
        <input
          className="btn"
          type="radio"
          name="fs-fw"
          autoComplete="off"
          aria-label="React"
        />
      </Filter>
    </fieldset>
  ),
};

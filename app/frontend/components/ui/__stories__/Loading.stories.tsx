import type { Meta, StoryObj } from "@storybook/react";
import Loading from "../Loading";

const meta: Meta<typeof Loading> = {
  title: "UI/Loading",
  component: Loading,
};

export default meta;
type Story = StoryObj<typeof Loading>;

export const Spinner: Story = {
  render: () => (
    <div className="flex items-end gap-2">
      <Loading variant="spinner" size="xs" />
      <Loading variant="spinner" size="sm" />
      <Loading variant="spinner" size="md" />
      <Loading variant="spinner" size="lg" />
      <Loading variant="spinner" size="xl" />
    </div>
  ),
};

export const Dots: Story = {
  render: () => (
    <div className="flex items-end gap-2">
      <Loading variant="dots" size="xs" />
      <Loading variant="dots" size="sm" />
      <Loading variant="dots" size="md" />
      <Loading variant="dots" size="lg" />
      <Loading variant="dots" size="xl" />
    </div>
  ),
};

export const Ring: Story = {
  render: () => (
    <div className="flex items-end gap-2">
      <Loading variant="ring" size="xs" />
      <Loading variant="ring" size="sm" />
      <Loading variant="ring" size="md" />
      <Loading variant="ring" size="lg" />
      <Loading variant="ring" size="xl" />
    </div>
  ),
};

export const Ball: Story = {
  render: () => (
    <div className="flex items-end gap-2">
      <Loading variant="ball" size="xs" />
      <Loading variant="ball" size="sm" />
      <Loading variant="ball" size="md" />
      <Loading variant="ball" size="lg" />
      <Loading variant="ball" size="xl" />
    </div>
  ),
};

export const Bars: Story = {
  render: () => (
    <div className="flex items-end gap-2">
      <Loading variant="bars" size="xs" />
      <Loading variant="bars" size="sm" />
      <Loading variant="bars" size="md" />
      <Loading variant="bars" size="lg" />
      <Loading variant="bars" size="xl" />
    </div>
  ),
};

export const InfinityVariant: Story = {
  render: () => (
    <div className="flex items-end gap-2">
      <Loading variant="infinity" size="xs" />
      <Loading variant="infinity" size="sm" />
      <Loading variant="infinity" size="md" />
      <Loading variant="infinity" size="lg" />
      <Loading variant="infinity" size="xl" />
    </div>
  ),
};

const colorClasses = [
  "text-neutral",
  "text-primary",
  "text-secondary",
  "text-accent",
  "text-info",
  "text-success",
  "text-warning",
  "text-error",
] as const;

export const Colors: Story = {
  render: () => (
    <div className="flex items-end gap-2">
      {colorClasses.map((className) => (
        <Loading
          key={className}
          variant="spinner"
          size="md"
          className={className}
        />
      ))}
    </div>
  ),
};

export const InButton: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <button className="btn">
        <Loading size="xs" />
        Loading
      </button>
      <button className="btn btn-primary" disabled>
        <Loading size="xs" />
        Loading
      </button>
    </div>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-80">
      <legend className="fieldset-legend">Data Loading</legend>
      <div className="flex flex-col items-center gap-2 py-4">
        <Loading variant="spinner" size="lg" className="text-primary" />
        <p className="text-sm opacity-50">Loading your data...</p>
      </div>
    </fieldset>
  ),
};

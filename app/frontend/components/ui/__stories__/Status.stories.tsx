import type { Meta, StoryObj } from "@storybook/react";
import Status from "../Status";

const meta: Meta<typeof Status> = {
  title: "UI/Status",
  component: Status,
};

export default meta;
type Story = StoryObj<typeof Status>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-end gap-2">
      <Status size="xs" />
      <Status size="sm" />
      <Status size="md" />
      <Status size="lg" />
      <Status size="xl" />
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex items-end gap-2">
      <Status color="neutral" />
      <Status color="primary" />
      <Status color="secondary" />
      <Status color="accent" />
      <Status color="info" />
      <Status color="success" />
      <Status color="warning" />
      <Status color="error" />
    </div>
  ),
};

export const WithPing: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <div className="inline-grid *:[grid-area:1/1]">
        <Status color="error" className="animate-ping" />
        <Status color="error" />
      </div>
      Server is down
    </div>
  ),
};

export const WithBounce: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Status color="info" className="animate-bounce" />
      Unread messages
    </div>
  ),
};

export const InText: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Status color="success" size="sm" />
        <span className="text-sm">Online</span>
      </div>
      <div className="flex items-center gap-2">
        <Status color="warning" size="sm" />
        <span className="text-sm">Away</span>
      </div>
      <div className="flex items-center gap-2">
        <Status color="error" size="sm" />
        <span className="text-sm">Offline</span>
      </div>
    </div>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-64">
      <legend className="fieldset-legend">System Status</legend>
      <div className="flex flex-col gap-2">
        <label className="flex items-center gap-2">
          <Status color="success" size="sm" />
          <span>Database</span>
        </label>
        <label className="flex items-center gap-2">
          <Status color="success" size="sm" />
          <span>Cache</span>
        </label>
        <label className="flex items-center gap-2">
          <Status color="warning" size="sm" />
          <span>Queue</span>
        </label>
        <label className="flex items-center gap-2">
          <Status color="error" size="sm" />
          <span>Auth Service</span>
        </label>
      </div>
    </fieldset>
  ),
};

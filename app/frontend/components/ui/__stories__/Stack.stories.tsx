import type { Meta, StoryObj } from "@storybook/react";
import Stack from "../Stack";

const meta: Meta<typeof Stack> = {
  title: "UI/Stack",
  component: Stack,
};

export default meta;
type Story = StoryObj<typeof Stack>;

export const Default: Story = {
  render: () => (
    <Stack className="h-20 w-32">
      <div className="grid rounded-box bg-primary text-primary-content place-content-center">
        1
      </div>
      <div className="grid rounded-box bg-accent text-accent-content place-content-center">
        2
      </div>
      <div className="grid rounded-box bg-secondary text-secondary-content place-content-center">
        3
      </div>
    </Stack>
  ),
};

export const StackedCards: Story = {
  render: () => (
    <Stack className="size-28">
      <div className="text-center border border-base-content card bg-base-100">
        <div className="card-body">A</div>
      </div>
      <div className="text-center border border-base-content card bg-base-100">
        <div className="card-body">B</div>
      </div>
      <div className="text-center border border-base-content card bg-base-100">
        <div className="card-body">C</div>
      </div>
    </Stack>
  ),
};

export const TopDirection: Story = {
  render: () => (
    <Stack align="top" className="size-28">
      <div className="text-center border border-base-content card bg-base-100">
        <div className="card-body">A</div>
      </div>
      <div className="text-center border border-base-content card bg-base-100">
        <div className="card-body">B</div>
      </div>
      <div className="text-center border border-base-content card bg-base-100">
        <div className="card-body">C</div>
      </div>
    </Stack>
  ),
};

export const StartDirection: Story = {
  render: () => (
    <Stack align="start" className="size-28">
      <div className="text-center border border-base-content card bg-base-100">
        <div className="card-body">A</div>
      </div>
      <div className="text-center border border-base-content card bg-base-100">
        <div className="card-body">B</div>
      </div>
      <div className="text-center border border-base-content card bg-base-100">
        <div className="card-body">C</div>
      </div>
    </Stack>
  ),
};

export const EndDirection: Story = {
  render: () => (
    <Stack align="end" className="size-28">
      <div className="text-center border border-base-content card bg-base-100">
        <div className="card-body">A</div>
      </div>
      <div className="text-center border border-base-content card bg-base-100">
        <div className="card-body">B</div>
      </div>
      <div className="text-center border border-base-content card bg-base-100">
        <div className="card-body">C</div>
      </div>
    </Stack>
  ),
};

export const WithShadow: Story = {
  render: () => (
    <Stack>
      <div className="text-center shadow-md card bg-base-200">
        <div className="card-body">A</div>
      </div>
      <div className="text-center shadow card bg-base-200">
        <div className="card-body">B</div>
      </div>
      <div className="text-center shadow-sm card bg-base-200">
        <div className="card-body">C</div>
      </div>
    </Stack>
  ),
};

export const Notifications: Story = {
  render: () => (
    <Stack className="w-80">
      <div className="shadow-md bg-base-100 card">
        <div className="card-body">
          <h2 className="card-title">Notification 1</h2>
          <p>You have 3 unread messages. Tap here to see.</p>
        </div>
      </div>
      <div className="shadow-md bg-base-100 card">
        <div className="card-body">
          <h2 className="card-title">Notification 2</h2>
          <p>You have 3 unread messages. Tap here to see.</p>
        </div>
      </div>
      <div className="shadow-md bg-base-100 card">
        <div className="card-body">
          <h2 className="card-title">Notification 3</h2>
          <p>You have 3 unread messages. Tap here to see.</p>
        </div>
      </div>
    </Stack>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-fit">
      <legend className="fieldset-legend">Stacked Cards</legend>
      <Stack className="size-24">
        <div className="text-center border border-base-content card bg-base-100">
          <div className="card-body p-2">X</div>
        </div>
        <div className="text-center border border-base-content card bg-base-100">
          <div className="card-body p-2">Y</div>
        </div>
        <div className="text-center border border-base-content card bg-base-100">
          <div className="card-body p-2">Z</div>
        </div>
      </Stack>
    </fieldset>
  ),
};

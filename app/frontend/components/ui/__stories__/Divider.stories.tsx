import type { Meta, StoryObj } from "@storybook/react";
import Divider from "../Divider";

const meta: Meta<typeof Divider> = {
  title: "UI/Divider",
  component: Divider,
};

export default meta;
type Story = StoryObj<typeof Divider>;

export const Default: Story = {
  render: () => (
    <div className="flex flex-col w-full">
      <div className="grid h-20 card bg-base-300 rounded-box place-items-center">
        content
      </div>
      <Divider>OR</Divider>
      <div className="grid h-20 card bg-base-300 rounded-box place-items-center">
        content
      </div>
    </div>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <div className="flex w-full">
      <div className="grid h-20 grow card bg-base-300 rounded-box place-items-center">
        content
      </div>
      <Divider horizontal>OR</Divider>
      <div className="grid h-20 grow card bg-base-300 rounded-box place-items-center">
        content
      </div>
    </div>
  ),
};

export const NoText: Story = {
  render: () => (
    <div className="flex flex-col w-full">
      <div className="grid h-20 card bg-base-300 rounded-box place-items-center">
        content
      </div>
      <Divider />
      <div className="grid h-20 card bg-base-300 rounded-box place-items-center">
        content
      </div>
    </div>
  ),
};

export const Responsive: Story = {
  render: () => (
    <div className="flex flex-col w-full lg:flex-row">
      <div className="grid grow h-32 card bg-base-300 rounded-box place-items-center">
        content
      </div>
      <Divider className="lg:divider-horizontal">OR</Divider>
      <div className="grid grow h-32 card bg-base-300 rounded-box place-items-center">
        content
      </div>
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col w-full">
      <Divider>Default</Divider>
      <Divider color="neutral">Neutral</Divider>
      <Divider color="primary">Primary</Divider>
      <Divider color="secondary">Secondary</Divider>
      <Divider color="accent">Accent</Divider>
      <Divider color="success">Success</Divider>
      <Divider color="warning">Warning</Divider>
      <Divider color="info">Info</Divider>
      <Divider color="error">Error</Divider>
    </div>
  ),
};

export const Positions: Story = {
  render: () => (
    <div className="flex flex-col w-full">
      <Divider placement="start">Start</Divider>
      <Divider>Default</Divider>
      <Divider placement="end">End</Divider>
    </div>
  ),
};

export const PositionsHorizontal: Story = {
  render: () => (
    <div className="flex w-full justify-center h-52">
      <Divider horizontal placement="start">
        Start
      </Divider>
      <Divider horizontal>Default</Divider>
      <Divider horizontal placement="end">
        End
      </Divider>
    </div>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-80">
      <legend className="fieldset-legend">Settings</legend>
      <div className="flex flex-col gap-2">
        <label className="flex items-center justify-between">
          <span>Notifications</span>
          <input type="checkbox" className="toggle" defaultChecked />
        </label>
        <Divider />
        <label className="flex items-center justify-between">
          <span>Dark mode</span>
          <input type="checkbox" className="toggle" />
        </label>
      </div>
    </fieldset>
  ),
};

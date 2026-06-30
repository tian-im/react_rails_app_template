import type { Meta, StoryObj } from "@storybook/react";
import Alert from "../Alert";

const meta: Meta<typeof Alert> = {
  title: "UI/Alert",
  component: Alert,
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Default: Story = {
  render: () => (
    <Alert>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        className="stroke-current text-info shrink-0 w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span>12 unread messages. Tap to see.</span>
    </Alert>
  ),
};

export const Info: Story = {
  render: () => (
    <Alert color="info">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        className="stroke-current shrink-0 w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span>New software update available.</span>
    </Alert>
  ),
};

export const Success: Story = {
  render: () => (
    <Alert color="success">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="stroke-current shrink-0 h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span>Your purchase has been confirmed!</span>
    </Alert>
  ),
};

export const Warning: Story = {
  render: () => (
    <Alert color="warning">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="stroke-current shrink-0 h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        />
      </svg>
      <span>Warning: Invalid email address!</span>
    </Alert>
  ),
};

export const Error: Story = {
  render: () => (
    <Alert color="error">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="stroke-current shrink-0 h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span>Error! Task failed successfully.</span>
    </Alert>
  ),
};

export const Soft: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Alert color="info" variant="soft">
        <span>12 unread messages. Tap to see.</span>
      </Alert>
      <Alert color="success" variant="soft">
        <span>Your purchase has been confirmed!</span>
      </Alert>
      <Alert color="warning" variant="soft">
        <span>Warning: Invalid email address!</span>
      </Alert>
      <Alert color="error" variant="soft">
        <span>Error! Task failed successfully.</span>
      </Alert>
    </div>
  ),
};

export const Outline: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Alert color="info" variant="outline">
        <span>12 unread messages. Tap to see.</span>
      </Alert>
      <Alert color="success" variant="outline">
        <span>Your purchase has been confirmed!</span>
      </Alert>
      <Alert color="warning" variant="outline">
        <span>Warning: Invalid email address!</span>
      </Alert>
      <Alert color="error" variant="outline">
        <span>Error! Task failed successfully.</span>
      </Alert>
    </div>
  ),
};

export const Dash: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Alert color="info" variant="dash">
        <span>12 unread messages. Tap to see.</span>
      </Alert>
      <Alert color="success" variant="dash">
        <span>Your purchase has been confirmed!</span>
      </Alert>
      <Alert color="warning" variant="dash">
        <span>Warning: Invalid email address!</span>
      </Alert>
      <Alert color="error" variant="dash">
        <span>Error! Task failed successfully.</span>
      </Alert>
    </div>
  ),
};

export const WithButtons: Story = {
  render: () => (
    <Alert vertical className="sm:alert-horizontal">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        className="stroke-current text-info shrink-0 w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span>we use cookies for no reason.</span>
      <div>
        <button className="btn btn-sm">Deny</button>
        <button className="btn btn-sm btn-primary">Accept</button>
      </div>
    </Alert>
  ),
};

export const WithTitleAndDescription: Story = {
  render: () => (
    <Alert vertical className="sm:alert-horizontal">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        className="stroke-current text-info shrink-0 w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <div>
        <h3 className="font-bold">New message!</h3>
        <div className="text-xs">You have 1 unread message</div>
      </div>
      <button className="btn btn-sm">See</button>
    </Alert>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-80">
      <legend className="fieldset-legend">System Status</legend>
      <Alert color="success" className="mb-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="stroke-current shrink-0 h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span className="text-sm">All systems operational</span>
      </Alert>
      <Alert color="warning">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="stroke-current shrink-0 h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
        <span className="text-sm">Scheduled maintenance tonight</span>
      </Alert>
    </fieldset>
  ),
};

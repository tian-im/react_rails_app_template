import type { Meta, StoryObj } from "@storybook/react";
import Badge from "../Badge";

const meta: Meta<typeof Badge> = {
  title: "UI/Badge",
  component: Badge,
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: { children: "Badge" },
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2 items-center">
      <Badge>Default</Badge>
      <Badge color="primary">Primary</Badge>
      <Badge color="secondary">Secondary</Badge>
      <Badge color="accent">Accent</Badge>
      <Badge color="neutral">Neutral</Badge>
      <Badge color="info">Info</Badge>
      <Badge color="success">Success</Badge>
      <Badge color="warning">Warning</Badge>
      <Badge color="error">Error</Badge>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2 items-center">
      <Badge size="xs">XSmall</Badge>
      <Badge size="sm">Small</Badge>
      <Badge size="md">Medium</Badge>
      <Badge size="lg">Large</Badge>
      <Badge size="xl">XLarge</Badge>
    </div>
  ),
};

export const Soft: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2 items-center">
      <Badge variant="soft" color="primary">
        Primary
      </Badge>
      <Badge variant="soft" color="secondary">
        Secondary
      </Badge>
      <Badge variant="soft" color="accent">
        Accent
      </Badge>
      <Badge variant="soft" color="info">
        Info
      </Badge>
      <Badge variant="soft" color="success">
        Success
      </Badge>
      <Badge variant="soft" color="warning">
        Warning
      </Badge>
      <Badge variant="soft" color="error">
        Error
      </Badge>
    </div>
  ),
};

export const Outline: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2 items-center">
      <Badge variant="outline" color="primary">
        Primary
      </Badge>
      <Badge variant="outline" color="secondary">
        Secondary
      </Badge>
      <Badge variant="outline" color="accent">
        Accent
      </Badge>
      <Badge variant="outline" color="info">
        Info
      </Badge>
      <Badge variant="outline" color="success">
        Success
      </Badge>
      <Badge variant="outline" color="warning">
        Warning
      </Badge>
      <Badge variant="outline" color="error">
        Error
      </Badge>
    </div>
  ),
};

export const Dash: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2 items-center">
      <Badge variant="dash" color="primary">
        Primary
      </Badge>
      <Badge variant="dash" color="secondary">
        Secondary
      </Badge>
      <Badge variant="dash" color="accent">
        Accent
      </Badge>
      <Badge variant="dash" color="info">
        Info
      </Badge>
      <Badge variant="dash" color="success">
        Success
      </Badge>
      <Badge variant="dash" color="warning">
        Warning
      </Badge>
      <Badge variant="dash" color="error">
        Error
      </Badge>
    </div>
  ),
};

export const NeutralOutlineDash: Story = {
  render: () => (
    <div className="bg-white p-6 rounded-box flex gap-2 justify-center">
      <Badge variant="outline" color="neutral">
        Outline
      </Badge>
      <Badge variant="dash" color="neutral">
        Dash
      </Badge>
    </div>
  ),
};

export const Ghost: Story = {
  args: { variant: "ghost", children: "ghost" },
};

export const Empty: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2 items-end">
      <Badge color="primary" size="xl" />
      <Badge color="primary" size="md" />
      <Badge color="primary" size="sm" />
      <Badge color="primary" size="xs" />
    </div>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2 items-center">
      <Badge color="info">
        <svg
          className="size-[1em]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="m12 17v-5.5c0-.276-.224-.5-.5-.5h-1.5" />
          <circle cx="12" cy="7.25" r="1.25" />
        </svg>
        Info
      </Badge>
      <Badge color="success">
        <svg
          className="size-[1em]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="7 13 10 16 17 8" />
        </svg>
        Success
      </Badge>
      <Badge color="warning">
        <svg
          className="size-[1em]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            d="M7.638 3.495 2.213 12.891c-.605 1.048.151 2.359 1.362 2.359H14.425c1.211 0 1.967-1.31 1.362-2.359L10.362 3.495c-.605-1.048-2.119-1.048-2.724 0Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="9"
            y1="6.5"
            x2="9"
            y2="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Warning
      </Badge>
      <Badge color="error">
        <svg
          className="size-[1em]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <rect
            x="1.972"
            y="11"
            width="20.056"
            height="2"
            transform="translate(-4.971 12) rotate(-45)"
          />
          <path d="M12 23c-6.065 0-11-4.935-11-11S5.935 1 12 1s11 4.935 11 11-4.935 11-11 11Zm0-20C7.038 3 3 7.037 3 12s4.038 9 9 9 9-4.037 9-9S16.962 3 12 3Z" />
        </svg>
        Error
      </Badge>
    </div>
  ),
};

export const InText: Story = {
  render: () => (
    <div className="grid gap-2">
      <span className="text-xl font-semibold">
        Heading 1<Badge size="xl">Badge</Badge>
      </span>
      <span className="text-lg font-semibold">
        Heading 2<Badge size="lg">Badge</Badge>
      </span>
      <span className="text-base font-semibold">
        Heading 3<Badge size="md">Badge</Badge>
      </span>
      <span className="text-sm font-semibold">
        Heading 4<Badge size="sm">Badge</Badge>
      </span>
      <span className="text-xs font-semibold">
        Heading 5<Badge size="xs">Badge</Badge>
      </span>
      <p className="text-xs">
        Paragraph
        <Badge size="xs">Badge</Badge>
      </p>
    </div>
  ),
};

export const InButton: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <button className="btn">
        Inbox
        <Badge size="sm">+99</Badge>
      </button>
      <button className="btn">
        Inbox
        <Badge size="sm" color="secondary">
          +99
        </Badge>
      </button>
    </div>
  ),
};

export const AsLink: Story = {
  args: { as: "a", href: "#", color: "primary", children: "View more" },
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-80">
      <legend className="fieldset-legend">Notifications</legend>
      <div className="flex flex-col gap-2">
        <label className="flex items-center justify-between">
          <span>Email alerts</span>
          <Badge size="sm" color="success">
            Active
          </Badge>
        </label>
        <label className="flex items-center justify-between">
          <span>SMS alerts</span>
          <Badge size="sm" color="warning">
            Pending
          </Badge>
        </label>
        <label className="flex items-center justify-between">
          <span>Push notifications</span>
          <Badge size="sm" color="error">
            Inactive
          </Badge>
        </label>
      </div>
    </fieldset>
  ),
};

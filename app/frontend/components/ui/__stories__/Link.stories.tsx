import type { Meta, StoryObj } from "@storybook/react";
import Link from "../Link";

const meta: Meta<typeof Link> = {
  title: "UI/Link",
  component: Link,
};

export default meta;
type Story = StoryObj<typeof Link>;

export const Default: Story = {
  args: { children: "Click me" },
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Link>Default</Link>
      <Link color="neutral">Neutral</Link>
      <Link color="primary">Primary</Link>
      <Link color="secondary">Secondary</Link>
      <Link color="accent">Accent</Link>
      <Link color="info">Info</Link>
      <Link color="success">Success</Link>
      <Link color="warning">Warning</Link>
      <Link color="error">Error</Link>
    </div>
  ),
};

export const Primary: Story = {
  args: { color: "primary", children: "Click me" },
};

export const Secondary: Story = {
  args: { color: "secondary", children: "Click me" },
};

export const Accent: Story = {
  args: { color: "accent", children: "Click me" },
};

export const Success: Story = {
  args: { color: "success", children: "Click me" },
};

export const Info: Story = {
  args: { color: "info", children: "Click me" },
};

export const Warning: Story = {
  args: { color: "warning", children: "Click me" },
};

export const Error: Story = {
  args: { color: "error", children: "Click me" },
};

export const Hover: Story = {
  args: { hover: true, children: "Click me" },
};

export const HoverColors: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Link hover>Default</Link>
      <Link hover color="primary">
        Primary
      </Link>
      <Link hover color="secondary">
        Secondary
      </Link>
      <Link hover color="accent">
        Accent
      </Link>
      <Link hover color="info">
        Info
      </Link>
      <Link hover color="success">
        Success
      </Link>
      <Link hover color="warning">
        Warning
      </Link>
      <Link hover color="error">
        Error
      </Link>
    </div>
  ),
};

export const AsButton: Story = {
  args: {
    as: "button",
    children: "Click me",
    onClick: () => {
      alert("Clicked!");
    },
  },
};

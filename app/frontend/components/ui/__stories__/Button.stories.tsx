import type { Meta, StoryObj } from "@storybook/react";
import { Heart, Mail } from "lucide-react";
import Button from "../Button";

const meta: Meta<typeof Button> = {
  title: "UI/Button",
  component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: { children: "Default" },
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button>Default</Button>
      <Button color="neutral">Neutral</Button>
      <Button color="primary">Primary</Button>
      <Button color="secondary">Secondary</Button>
      <Button color="accent">Accent</Button>
      <Button color="info">Info</Button>
      <Button color="success">Success</Button>
      <Button color="warning">Warning</Button>
      <Button color="error">Error</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="xs">XSmall</Button>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">XLarge</Button>
    </div>
  ),
};

export const Outline: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline">Default</Button>
      <Button variant="outline" color="primary">
        Primary
      </Button>
      <Button variant="outline" color="secondary">
        Secondary
      </Button>
      <Button variant="outline" color="accent">
        Accent
      </Button>
      <Button variant="outline" color="info">
        Info
      </Button>
      <Button variant="outline" color="success">
        Success
      </Button>
      <Button variant="outline" color="warning">
        Warning
      </Button>
      <Button variant="outline" color="error">
        Error
      </Button>
    </div>
  ),
};

export const Dash: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button variant="dash">Default</Button>
      <Button variant="dash" color="primary">
        Primary
      </Button>
      <Button variant="dash" color="secondary">
        Secondary
      </Button>
      <Button variant="dash" color="accent">
        Accent
      </Button>
      <Button variant="dash" color="info">
        Info
      </Button>
      <Button variant="dash" color="success">
        Success
      </Button>
      <Button variant="dash" color="warning">
        Warning
      </Button>
      <Button variant="dash" color="error">
        Error
      </Button>
    </div>
  ),
};

export const Soft: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button variant="soft">Default</Button>
      <Button variant="soft" color="primary">
        Primary
      </Button>
      <Button variant="soft" color="secondary">
        Secondary
      </Button>
      <Button variant="soft" color="accent">
        Accent
      </Button>
      <Button variant="soft" color="info">
        Info
      </Button>
      <Button variant="soft" color="success">
        Success
      </Button>
      <Button variant="soft" color="warning">
        Warning
      </Button>
      <Button variant="soft" color="error">
        Error
      </Button>
    </div>
  ),
};

export const NeutralOutlineDash: Story = {
  render: () => (
    <div className="bg-white p-6 w-full flex gap-2 justify-center">
      <Button color="neutral" variant="outline">
        Outline
      </Button>
      <Button color="neutral" variant="dash">
        Dash
      </Button>
    </div>
  ),
};

export const Ghost: Story = {
  args: { variant: "ghost", children: "Ghost" },
};

export const Link: Story = {
  args: { variant: "link", children: "Link" },
};

export const Active: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button active>Default</Button>
      <Button active color="primary">
        Primary
      </Button>
      <Button active color="secondary">
        Secondary
      </Button>
      <Button active color="accent">
        Accent
      </Button>
      <Button active color="info">
        Info
      </Button>
      <Button active color="success">
        Success
      </Button>
      <Button active color="warning">
        Warning
      </Button>
      <Button active color="error">
        Error
      </Button>
    </div>
  ),
};

export const Wide: Story = {
  args: { wide: true, children: "Wide" },
};

export const Block: Story = {
  args: { block: true, children: "Block" },
};

export const Square: Story = {
  render: () => (
    <Button square aria-label="Like">
      <Heart className="size-[1.2em]" />
    </Button>
  ),
};

export const Circle: Story = {
  render: () => (
    <Button circle aria-label="Like">
      <Heart className="size-[1.2em]" />
    </Button>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Button>
        <Mail className="size-[1.2em]" />
        Email
      </Button>
      <Button>
        Send
        <Mail className="size-[1.2em]" />
      </Button>
    </div>
  ),
};

export const Loading: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Button loading aria-label="Loading" />
      <Button loading>Loading</Button>
    </div>
  ),
};

export const LoadingSquare: Story = {
  render: () => <Button loading square aria-label="Loading" />,
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Button disabled>Disabled</Button>
      <Button disabled color="primary">
        Primary Disabled
      </Button>
    </div>
  ),
};

export const AsLink: Story = {
  args: {
    as: "a",
    href: "#",
    children: "Link Button",
  },
};

export const Responsive: Story = {
  args: {
    size: "xs",
    className: "sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl",
    children: "Responsive",
  },
};

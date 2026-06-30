import type { Meta, StoryObj } from "@storybook/react";
import Otp from "../Otp";

const meta: Meta<typeof Otp> = {
  title: "UI/Otp",
  component: Otp,
};

export default meta;
type Story = StoryObj<typeof Otp>;

export const FourDigits: Story = {
  args: { length: 4 },
};

export const SixDigits: Story = {
  args: { length: 6 },
};

export const Joined: Story = {
  args: { length: 4, joined: true },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 items-center">
      <Otp length={4} size="xs" />
      <Otp length={4} size="sm" />
      <Otp length={4} />
      <Otp length={4} size="lg" />
      <Otp length={4} size="xl" />
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-4 items-center">
      <Otp length={4} color="neutral" />
      <Otp length={4} color="primary" />
      <Otp length={4} color="secondary" />
      <Otp length={4} color="accent" />
      <Otp length={4} color="info" />
      <Otp length={4} color="success" />
      <Otp length={4} color="warning" />
      <Otp length={4} color="error" />
    </div>
  ),
};

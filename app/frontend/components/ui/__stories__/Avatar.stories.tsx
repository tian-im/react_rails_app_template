import type { Meta, StoryObj } from "@storybook/react";
import Avatar from "../Avatar";

const meta: Meta<typeof Avatar> = {
  title: "UI/Avatar",
  component: Avatar,
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const Default: Story = {
  render: () => (
    <Avatar>
      <div className="w-24 rounded bg-base-300">
        <div className="aspect-square flex items-center justify-center text-base-content/50 text-sm">
          img
        </div>
      </div>
    </Avatar>
  ),
};

export const CustomSizes: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      <Avatar>
        <div className="w-24 rounded bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-sm">
            24
          </div>
        </div>
      </Avatar>
      <Avatar>
        <div className="w-16 rounded bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-xs">
            16
          </div>
        </div>
      </Avatar>
      <Avatar>
        <div className="w-12 rounded bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-xs">
            12
          </div>
        </div>
      </Avatar>
      <Avatar>
        <div className="w-8 rounded bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-[8px]">
            8
          </div>
        </div>
      </Avatar>
    </div>
  ),
};

export const Rounded: Story = {
  render: () => (
    <div className="flex gap-4">
      <Avatar>
        <div className="w-24 rounded-xl bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-sm">
            R
          </div>
        </div>
      </Avatar>
      <Avatar>
        <div className="w-24 rounded-full bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-sm">
            ●
          </div>
        </div>
      </Avatar>
    </div>
  ),
};

export const WithMask: Story = {
  render: () => (
    <div className="flex gap-4">
      <Avatar>
        <div className="w-24 mask mask-heart bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-sm">
            ♥
          </div>
        </div>
      </Avatar>
      <Avatar>
        <div className="w-24 mask mask-squircle bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-sm">
            S
          </div>
        </div>
      </Avatar>
      <Avatar>
        <div className="w-24 mask mask-hexagon-2 bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-sm">
            H
          </div>
        </div>
      </Avatar>
    </div>
  ),
};

export const Group: Story = {
  render: () => (
    <Avatar.Group className="-space-x-6">
      <Avatar>
        <div className="w-12 bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-xs">
            A
          </div>
        </div>
      </Avatar>
      <Avatar>
        <div className="w-12 bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-xs">
            B
          </div>
        </div>
      </Avatar>
      <Avatar>
        <div className="w-12 bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-xs">
            C
          </div>
        </div>
      </Avatar>
      <Avatar>
        <div className="w-12 bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-xs">
            D
          </div>
        </div>
      </Avatar>
    </Avatar.Group>
  ),
};

export const GroupWithCounter: Story = {
  render: () => (
    <Avatar.Group className="-space-x-6">
      <Avatar>
        <div className="w-12 bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-xs">
            A
          </div>
        </div>
      </Avatar>
      <Avatar>
        <div className="w-12 bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-xs">
            B
          </div>
        </div>
      </Avatar>
      <Avatar>
        <div className="w-12 bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-xs">
            C
          </div>
        </div>
      </Avatar>
      <Avatar placeholder>
        <div className="w-12 bg-neutral text-neutral-content">
          <div className="aspect-square flex items-center justify-center text-xs">
            +99
          </div>
        </div>
      </Avatar>
    </Avatar.Group>
  ),
};

export const WithRing: Story = {
  render: () => (
    <Avatar>
      <div className="w-24 rounded-full ring-2 ring-primary ring-offset-base-100 ring-offset-2 bg-base-300">
        <div className="aspect-square flex items-center justify-center text-base-content/50 text-sm">
          ★
        </div>
      </div>
    </Avatar>
  ),
};

export const WithPresence: Story = {
  render: () => (
    <div className="flex gap-4 items-center">
      <Avatar online>
        <div className="w-24 rounded-full bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-sm">
            Online
          </div>
        </div>
      </Avatar>
      <Avatar offline>
        <div className="w-24 rounded-full bg-base-300">
          <div className="aspect-square flex items-center justify-center text-base-content/50 text-sm">
            Offline
          </div>
        </div>
      </Avatar>
    </div>
  ),
};

export const Placeholder: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      <Avatar placeholder>
        <div className="bg-neutral text-neutral-content rounded-full w-24">
          <div className="aspect-square flex items-center justify-center text-3xl">
            D
          </div>
        </div>
      </Avatar>
      <Avatar placeholder online>
        <div className="bg-neutral text-neutral-content rounded-full w-16">
          <div className="aspect-square flex items-center justify-center text-xl">
            AI
          </div>
        </div>
      </Avatar>
      <Avatar placeholder>
        <div className="bg-neutral text-neutral-content rounded-full w-12">
          <div className="aspect-square flex items-center justify-center text-sm">
            SY
          </div>
        </div>
      </Avatar>
      <Avatar placeholder>
        <div className="bg-neutral text-neutral-content rounded-full w-8">
          <div className="aspect-square flex items-center justify-center text-xs">
            UI
          </div>
        </div>
      </Avatar>
    </div>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-fit">
      <legend className="fieldset-legend">Team</legend>
      <Avatar.Group className="-space-x-4">
        <Avatar>
          <div className="w-10 bg-base-300 rounded-full">
            <div className="aspect-square flex items-center justify-center text-base-content/50 text-xs">
              JD
            </div>
          </div>
        </Avatar>
        <Avatar>
          <div className="w-10 bg-base-300 rounded-full">
            <div className="aspect-square flex items-center justify-center text-base-content/50 text-xs">
              SM
            </div>
          </div>
        </Avatar>
        <Avatar placeholder>
          <div className="w-10 bg-neutral text-neutral-content rounded-full">
            <div className="aspect-square flex items-center justify-center text-xs">
              +2
            </div>
          </div>
        </Avatar>
      </Avatar.Group>
    </fieldset>
  ),
};

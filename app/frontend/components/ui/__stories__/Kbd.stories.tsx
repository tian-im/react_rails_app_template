import type { Meta, StoryObj } from "@storybook/react";
import Kbd from "../Kbd";

const meta: Meta<typeof Kbd> = {
  title: "UI/Kbd",
  component: Kbd,
};

export default meta;
type Story = StoryObj<typeof Kbd>;

export const Default: Story = {
  args: { children: "K" },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2 items-center">
      <Kbd size="xs">XSmall</Kbd>
      <Kbd size="sm">Small</Kbd>
      <Kbd size="md">Medium</Kbd>
      <Kbd size="lg">Large</Kbd>
      <Kbd size="xl">XLarge</Kbd>
    </div>
  ),
};

export const InText: Story = {
  render: () => (
    <span>
      Press <Kbd size="sm">F</Kbd> to pay respects.
    </span>
  ),
};

export const KeyCombination: Story = {
  render: () => (
    <div className="flex items-center gap-1">
      <Kbd>ctrl</Kbd>
      <span>+</span>
      <Kbd>shift</Kbd>
      <span>+</span>
      <Kbd>del</Kbd>
    </div>
  ),
};

export const FunctionKeys: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Kbd>⌘</Kbd>
      <Kbd>⌥</Kbd>
      <Kbd>⇧</Kbd>
      <Kbd>⌃</Kbd>
    </div>
  ),
};

export const FullKeyboard: Story = {
  render: () => (
    <div className="overflow-x-auto">
      <div className="flex justify-center gap-1 w-full mb-1">
        <Kbd>q</Kbd>
        <Kbd>w</Kbd>
        <Kbd>e</Kbd>
        <Kbd>r</Kbd>
        <Kbd>t</Kbd>
        <Kbd>y</Kbd>
        <Kbd>u</Kbd>
        <Kbd>i</Kbd>
        <Kbd>o</Kbd>
        <Kbd>p</Kbd>
      </div>
      <div className="flex justify-center gap-1 w-full mb-1">
        <Kbd>a</Kbd>
        <Kbd>s</Kbd>
        <Kbd>d</Kbd>
        <Kbd>f</Kbd>
        <Kbd>g</Kbd>
        <Kbd>h</Kbd>
        <Kbd>j</Kbd>
        <Kbd>k</Kbd>
        <Kbd>l</Kbd>
      </div>
      <div className="flex justify-center gap-1 w-full mb-1">
        <Kbd>z</Kbd>
        <Kbd>x</Kbd>
        <Kbd>c</Kbd>
        <Kbd>v</Kbd>
        <Kbd>b</Kbd>
        <Kbd>n</Kbd>
        <Kbd>m</Kbd>
        <Kbd>/</Kbd>
      </div>
    </div>
  ),
};

export const ArrowKeys: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-1">
      <Kbd>▲</Kbd>
      <div className="flex gap-12">
        <Kbd>◀︎</Kbd>
        <Kbd>▶︎</Kbd>
      </div>
      <Kbd>▼</Kbd>
    </div>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-fit">
      <legend className="fieldset-legend">Keyboard Shortcuts</legend>
      <div className="flex items-center gap-2">
        <span className="text-sm">Save:</span>
        <Kbd size="sm">⌘</Kbd>
        <span>+</span>
        <Kbd size="sm">S</Kbd>
      </div>
    </fieldset>
  ),
};

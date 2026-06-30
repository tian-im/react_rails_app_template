import type { Meta, StoryObj } from "@storybook/react";
import Countdown from "../Countdown";

const meta: Meta<typeof Countdown> = {
  title: "UI/Countdown",
  component: Countdown,
};

export default meta;
type Story = StoryObj<typeof Countdown>;

export const Default: Story = {
  render: () => (
    <Countdown>
      <Countdown.Item value={59} />
    </Countdown>
  ),
};

export const LargeText2Digits: Story = {
  render: () => (
    <Countdown className="font-mono text-6xl">
      <Countdown.Item value={59} digits={2} />
    </Countdown>
  ),
};

export const ClockCountdown: Story = {
  render: () => (
    <Countdown className="font-mono text-2xl">
      <Countdown.Item value={10} />h
      <Countdown.Item value={24} />m
      <Countdown.Item value={59} />s
    </Countdown>
  ),
};

export const ClockCountdownWithColons: Story = {
  render: () => (
    <Countdown className="font-mono text-2xl">
      <Countdown.Item value={10} />:
      <Countdown.Item value={24} digits={2} />:
      <Countdown.Item value={59} digits={2} />
    </Countdown>
  ),
};

export const LargeTextWithLabels: Story = {
  render: () => (
    <div className="flex gap-5">
      <div>
        <Countdown className="font-mono text-4xl">
          <Countdown.Item value={15} />
        </Countdown>
        days
      </div>
      <div>
        <Countdown className="font-mono text-4xl">
          <Countdown.Item value={10} />
        </Countdown>
        hours
      </div>
      <div>
        <Countdown className="font-mono text-4xl">
          <Countdown.Item value={24} />
        </Countdown>
        minutes
      </div>
      <div>
        <Countdown className="font-mono text-4xl">
          <Countdown.Item value={59} />
        </Countdown>
        sec
      </div>
    </div>
  ),
};

export const LabelsUnder: Story = {
  render: () => (
    <div className="grid grid-flow-col gap-5 text-center auto-cols-max">
      <div className="flex flex-col">
        <Countdown className="font-mono text-5xl">
          <Countdown.Item value={15} />
        </Countdown>
        days
      </div>
      <div className="flex flex-col">
        <Countdown className="font-mono text-5xl">
          <Countdown.Item value={10} />
        </Countdown>
        hours
      </div>
      <div className="flex flex-col">
        <Countdown className="font-mono text-5xl">
          <Countdown.Item value={24} />
        </Countdown>
        min
      </div>
      <div className="flex flex-col">
        <Countdown className="font-mono text-5xl">
          <Countdown.Item value={59} />
        </Countdown>
        sec
      </div>
    </div>
  ),
};

export const InBoxes: Story = {
  render: () => (
    <div className="grid grid-flow-col gap-5 text-center auto-cols-max">
      <div className="flex flex-col p-2 bg-neutral rounded-box text-neutral-content">
        <Countdown className="font-mono text-5xl">
          <Countdown.Item value={15} />
        </Countdown>
        days
      </div>
      <div className="flex flex-col p-2 bg-neutral rounded-box text-neutral-content">
        <Countdown className="font-mono text-5xl">
          <Countdown.Item value={10} />
        </Countdown>
        hours
      </div>
      <div className="flex flex-col p-2 bg-neutral rounded-box text-neutral-content">
        <Countdown className="font-mono text-5xl">
          <Countdown.Item value={24} />
        </Countdown>
        min
      </div>
      <div className="flex flex-col p-2 bg-neutral rounded-box text-neutral-content">
        <Countdown className="font-mono text-5xl">
          <Countdown.Item value={59} />
        </Countdown>
        sec
      </div>
    </div>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-fit">
      <legend className="fieldset-legend">Time Remaining</legend>
      <Countdown className="font-mono text-3xl">
        <Countdown.Item value={15} digits={2} />:
        <Countdown.Item value={30} digits={2} />:
        <Countdown.Item value={45} digits={2} />
      </Countdown>
    </fieldset>
  ),
};

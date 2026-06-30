import type { Meta, StoryObj } from "@storybook/react";
import Stats from "../Stat";

const meta: Meta<typeof Stats> = {
  title: "UI/Stats",
  component: Stats,
};

export default meta;
type Story = StoryObj<typeof Stats>;

export const Default: Story = {
  render: () => (
    <Stats className="shadow">
      <Stats.Stat>
        <Stats.Title>Total Page Views</Stats.Title>
        <Stats.Value>89,400</Stats.Value>
        <Stats.Desc>21% more than last month</Stats.Desc>
      </Stats.Stat>
    </Stats>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <Stats className="shadow">
      <Stats.Stat>
        <Stats.Figure className="text-primary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            className="inline-block w-8 h-8 stroke-current"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </Stats.Figure>
        <Stats.Title>Total Likes</Stats.Title>
        <Stats.Value className="text-primary">25.6K</Stats.Value>
        <Stats.Desc>21% more than last month</Stats.Desc>
      </Stats.Stat>
      <Stats.Stat>
        <Stats.Figure className="text-secondary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            className="inline-block w-8 h-8 stroke-current"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
        </Stats.Figure>
        <Stats.Title>Page Views</Stats.Title>
        <Stats.Value className="text-secondary">2.6M</Stats.Value>
        <Stats.Desc>21% more than last month</Stats.Desc>
      </Stats.Stat>
    </Stats>
  ),
};

export const CenteredItems: Story = {
  render: () => (
    <Stats className="shadow">
      <Stats.Stat className="place-items-center">
        <Stats.Title>Downloads</Stats.Title>
        <Stats.Value>31K</Stats.Value>
        <Stats.Desc>From January 1st to February 1st</Stats.Desc>
      </Stats.Stat>
      <Stats.Stat className="place-items-center">
        <Stats.Title>Users</Stats.Title>
        <Stats.Value className="text-secondary">4,200</Stats.Value>
        <Stats.Desc className="text-secondary">↗︎ 40 (2%)</Stats.Desc>
      </Stats.Stat>
    </Stats>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Stats className="shadow" vertical>
      <Stats.Stat>
        <Stats.Title>Downloads</Stats.Title>
        <Stats.Value>31K</Stats.Value>
        <Stats.Desc>Jan 1st - Feb 1st</Stats.Desc>
      </Stats.Stat>
      <Stats.Stat>
        <Stats.Title>New Users</Stats.Title>
        <Stats.Value>4,200</Stats.Value>
        <Stats.Desc>↗︎ 400 (22%)</Stats.Desc>
      </Stats.Stat>
    </Stats>
  ),
};

export const WithActions: Story = {
  render: () => (
    <Stats className="bg-base-100 border border-base-300">
      <Stats.Stat>
        <Stats.Title>Account balance</Stats.Title>
        <Stats.Value>$89,400</Stats.Value>
        <Stats.Actions>
          <button className="btn btn-xs btn-success">Add funds</button>
        </Stats.Actions>
      </Stats.Stat>
      <Stats.Stat>
        <Stats.Title>Current balance</Stats.Title>
        <Stats.Value>$89,400</Stats.Value>
        <Stats.Actions>
          <button className="btn btn-xs">Withdrawal</button>
          <button className="btn btn-xs">Deposit</button>
        </Stats.Actions>
      </Stats.Stat>
    </Stats>
  ),
};

export const Responsive: Story = {
  render: () => (
    <Stats className="shadow stats-vertical lg:stats-horizontal">
      <Stats.Stat>
        <Stats.Title>Downloads</Stats.Title>
        <Stats.Value>31K</Stats.Value>
        <Stats.Desc>Jan 1st - Feb 1st</Stats.Desc>
      </Stats.Stat>
      <Stats.Stat>
        <Stats.Title>New Users</Stats.Title>
        <Stats.Value>4,200</Stats.Value>
        <Stats.Desc>↗︎ 400 (22%)</Stats.Desc>
      </Stats.Stat>
    </Stats>
  ),
};

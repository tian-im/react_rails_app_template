import type { Meta, StoryObj } from "@storybook/react";
import List from "../List";

const meta: Meta<typeof List> = {
  title: "UI/List",
  component: List,
};

export default meta;
type Story = StoryObj<typeof List>;

const songs = [
  { number: "01", name: "Dio Lupa", title: "Remaining Reason", initials: "DL" },
  {
    number: "02",
    name: "Ellie Beilish",
    title: "Bears of a fever",
    initials: "EB",
  },
  {
    number: "03",
    name: "Sabrino Gardener",
    title: "Cappuccino",
    initials: "SG",
  },
];

export const Default: Story = {
  render: () => (
    <div className="w-full max-w-lg">
      <List className="bg-base-100 rounded-box shadow-md">
        <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
          Most played songs this week
        </li>
        {songs.map((song) => (
          <List.Row key={song.number}>
            <div className="size-10 rounded-box bg-base-300 flex items-center justify-center text-xs font-bold">
              {song.initials}
            </div>
            <div>
              <div>{song.name}</div>
              <div className="text-xs uppercase font-semibold opacity-60">
                {song.title}
              </div>
            </div>
            <button className="btn btn-square btn-ghost btn-sm">
              <svg
                className="size-[1.2em]"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 3L20 12 6 21 6 3z" />
              </svg>
            </button>
            <button className="btn btn-square btn-ghost btn-sm">
              <svg
                className="size-[1.2em]"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </button>
          </List.Row>
        ))}
      </List>
    </div>
  ),
};

export const ThirdColumnGrows: Story = {
  render: () => (
    <div className="w-full max-w-lg">
      <List className="bg-base-100 rounded-box shadow-md">
        <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
          Most played songs this week
        </li>
        {songs.map((song) => (
          <List.Row key={song.number}>
            <div className="text-4xl font-thin opacity-30 tabular-nums">
              {song.number}
            </div>
            <div className="size-10 rounded-box bg-base-300 flex items-center justify-center text-xs font-bold">
              {song.initials}
            </div>
            <div className="list-col-grow">
              <div>{song.name}</div>
              <div className="text-xs uppercase font-semibold opacity-60">
                {song.title}
              </div>
            </div>
            <button className="btn btn-square btn-ghost btn-sm">
              <svg
                className="size-[1.2em]"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 3L20 12 6 21 6 3z" />
              </svg>
            </button>
          </List.Row>
        ))}
      </List>
    </div>
  ),
};

const descriptions = [
  '"Remaining Reason" became an instant hit, praised for its haunting sound and emotional depth.',
  '"Bears of a Fever" captivated audiences with its intense energy and mysterious lyrics.',
  '"Cappuccino" quickly gained attention for its smooth melody and relatable themes.',
];

export const ThirdColumnWrap: Story = {
  render: () => (
    <div className="w-full max-w-lg">
      <List className="bg-base-100 rounded-box shadow-md">
        <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
          Most played songs this week
        </li>
        {songs.map((song, i) => (
          <List.Row key={song.number}>
            <div className="size-10 rounded-box bg-base-300 flex items-center justify-center text-xs font-bold">
              {song.initials}
            </div>
            <div>
              <div>{song.name}</div>
              <div className="text-xs uppercase font-semibold opacity-60">
                {song.title}
              </div>
            </div>
            <p className="list-col-wrap text-xs">{descriptions[i]}</p>
            <button className="btn btn-square btn-ghost btn-sm">
              <svg
                className="size-[1.2em]"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 3L20 12 6 21 6 3z" />
              </svg>
            </button>
            <button className="btn btn-square btn-ghost btn-sm">
              <svg
                className="size-[1.2em]"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </button>
          </List.Row>
        ))}
      </List>
    </div>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-full max-w-lg">
      <legend className="fieldset-legend">Queue</legend>
      <List className="bg-base-100">
        <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">Next up</li>
        {songs.slice(0, 2).map((song) => (
          <List.Row key={song.number}>
            <div className="size-8 rounded-box bg-base-300 flex items-center justify-center text-[10px] font-bold">
              {song.initials}
            </div>
            <div>
              <div className="text-sm">{song.name}</div>
              <div className="text-[10px] uppercase font-semibold opacity-60">
                {song.title}
              </div>
            </div>
          </List.Row>
        ))}
      </List>
    </fieldset>
  ),
};

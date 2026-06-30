import type { Meta, StoryObj } from "@storybook/react";
import Mask from "../Mask";

const meta: Meta<typeof Mask> = {
  title: "UI/Mask",
  component: Mask,
};

export default meta;
type Story = StoryObj<typeof Mask>;

const shapes = [
  "squircle",
  "heart",
  "hexagon",
  "hexagon-2",
  "decagon",
  "pentagon",
  "diamond",
  "square",
  "circle",
  "star",
  "star-2",
  "triangle",
  "triangle-2",
  "triangle-3",
  "triangle-4",
] as const;

export const AllShapes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {shapes.map((shape) => (
        <div key={shape} className="flex flex-col items-center gap-1">
          <Mask variant={shape} as="div" className="w-24 h-24 bg-primary" />
          <span className="text-xs opacity-50">{shape}</span>
        </div>
      ))}
    </div>
  ),
};

export const WithCustomColors: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {shapes.slice(0, 5).map((shape) => (
        <Mask
          key={shape}
          variant={shape}
          as="div"
          className="w-32 h-32 bg-gradient-to-br from-primary to-secondary"
        />
      ))}
    </div>
  ),
};

export const HalfMasks: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      <div className="flex flex-col items-center gap-1">
        <Mask
          variant="star-2"
          half={1}
          as="div"
          className="w-24 h-24 bg-warning"
        />
        <span className="text-xs opacity-50">half-1</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Mask
          variant="star-2"
          half={2}
          as="div"
          className="w-24 h-24 bg-warning"
        />
        <span className="text-xs opacity-50">half-2</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Mask variant="star-2" as="div" className="w-24 h-24 bg-warning" />
        <span className="text-xs opacity-50">full</span>
      </div>
    </div>
  ),
};

export const InsideRating: Story = {
  render: () => (
    <div className="rating rating-lg rating-half">
      <input
        type="radio"
        name="half-rating"
        className="rating-hidden"
        aria-label="clear"
      />
      <input
        type="radio"
        name="half-rating"
        className="mask mask-star-2 mask-half-1 bg-green-500"
        aria-label="0.5 star"
      />
      <input
        type="radio"
        name="half-rating"
        className="mask mask-star-2 mask-half-2 bg-green-500"
        aria-label="1 star"
      />
      <input
        type="radio"
        name="half-rating"
        className="mask mask-star-2 mask-half-1 bg-green-500"
        aria-label="1.5 star"
        defaultChecked
      />
      <input
        type="radio"
        name="half-rating"
        className="mask mask-star-2 mask-half-2 bg-green-500"
        aria-label="2 star"
      />
      <input
        type="radio"
        name="half-rating"
        className="mask mask-star-2 mask-half-1 bg-green-500"
        aria-label="2.5 star"
      />
      <input
        type="radio"
        name="half-rating"
        className="mask mask-star-2 mask-half-2 bg-green-500"
        aria-label="3 star"
      />
    </div>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-fit">
      <legend className="fieldset-legend">Avatar Shapes</legend>
      <div className="flex gap-4">
        <div className="flex flex-col items-center gap-1">
          <Mask variant="circle" as="div" className="w-16 h-16 bg-primary" />
          <span className="text-xs">Circle</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Mask
            variant="squircle"
            as="div"
            className="w-16 h-16 bg-secondary"
          />
          <span className="text-xs">Squircle</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Mask variant="hexagon" as="div" className="w-16 h-16 bg-accent" />
          <span className="text-xs">Hexagon</span>
        </div>
      </div>
    </fieldset>
  ),
};

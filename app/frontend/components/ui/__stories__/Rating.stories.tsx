import type { Meta, StoryObj } from "@storybook/react";
import Rating from "../Rating";

const meta: Meta<typeof Rating> = {
  title: "UI/Rating",
  component: Rating,
};

export default meta;
type Story = StoryObj<typeof Rating>;

export const Default: Story = {
  render: () => (
    <Rating>
      <Rating.Item name="default-rating" defaultChecked aria-label="1 star" />
      <Rating.Item name="default-rating" aria-label="2 star" />
      <Rating.Item name="default-rating" aria-label="3 star" />
      <Rating.Item name="default-rating" aria-label="4 star" />
      <Rating.Item name="default-rating" aria-label="5 star" />
    </Rating>
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <Rating>
      <div className="mask mask-star" aria-label="1 star" />
      <div className="mask mask-star" aria-label="2 star" />
      <div className="mask mask-star" aria-label="3 star" aria-current="true" />
      <div className="mask mask-star" aria-label="4 star" />
      <div className="mask mask-star" aria-label="5 star" />
    </Rating>
  ),
};

export const Star2Warning: Story = {
  render: () => (
    <Rating>
      <Rating.Item
        variant="star-2"
        className="bg-orange-400"
        name="star2"
        aria-label="1 star"
      />
      <Rating.Item
        variant="star-2"
        className="bg-orange-400"
        name="star2"
        defaultChecked
        aria-label="2 star"
      />
      <Rating.Item
        variant="star-2"
        className="bg-orange-400"
        name="star2"
        aria-label="3 star"
      />
      <Rating.Item
        variant="star-2"
        className="bg-orange-400"
        name="star2"
        aria-label="4 star"
      />
      <Rating.Item
        variant="star-2"
        className="bg-orange-400"
        name="star2"
        aria-label="5 star"
      />
    </Rating>
  ),
};

export const HeartColors: Story = {
  render: () => (
    <Rating className="gap-1">
      <Rating.Item
        variant="heart"
        className="bg-red-400"
        name="hearts"
        aria-label="1 star"
      />
      <Rating.Item
        variant="heart"
        className="bg-orange-400"
        name="hearts"
        defaultChecked
        aria-label="2 star"
      />
      <Rating.Item
        variant="heart"
        className="bg-yellow-400"
        name="hearts"
        aria-label="3 star"
      />
      <Rating.Item
        variant="heart"
        className="bg-lime-400"
        name="hearts"
        aria-label="4 star"
      />
      <Rating.Item
        variant="heart"
        className="bg-green-400"
        name="hearts"
        aria-label="5 star"
      />
    </Rating>
  ),
};

export const Star2Green: Story = {
  render: () => (
    <Rating>
      <Rating.Item
        variant="star-2"
        className="bg-green-500"
        name="green"
        aria-label="1 star"
      />
      <Rating.Item
        variant="star-2"
        className="bg-green-500"
        name="green"
        defaultChecked
        aria-label="2 star"
      />
      <Rating.Item
        variant="star-2"
        className="bg-green-500"
        name="green"
        aria-label="3 star"
      />
      <Rating.Item
        variant="star-2"
        className="bg-green-500"
        name="green"
        aria-label="4 star"
      />
      <Rating.Item
        variant="star-2"
        className="bg-green-500"
        name="green"
        aria-label="5 star"
      />
    </Rating>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-2 items-center">
      <Rating size="xs">
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-xs"
          aria-label="1 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-xs"
          defaultChecked
          aria-label="2 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-xs"
          aria-label="3 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-xs"
          aria-label="4 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-xs"
          aria-label="5 star"
        />
      </Rating>
      <Rating size="sm">
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-sm"
          aria-label="1 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-sm"
          defaultChecked
          aria-label="2 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-sm"
          aria-label="3 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-sm"
          aria-label="4 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-sm"
          aria-label="5 star"
        />
      </Rating>
      <Rating size="md">
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-md"
          aria-label="1 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-md"
          defaultChecked
          aria-label="2 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-md"
          aria-label="3 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-md"
          aria-label="4 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-md"
          aria-label="5 star"
        />
      </Rating>
      <Rating size="lg">
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-lg"
          aria-label="1 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-lg"
          defaultChecked
          aria-label="2 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-lg"
          aria-label="3 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-lg"
          aria-label="4 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-lg"
          aria-label="5 star"
        />
      </Rating>
      <Rating size="xl">
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-xl"
          aria-label="1 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-xl"
          defaultChecked
          aria-label="2 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-xl"
          aria-label="3 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-xl"
          aria-label="4 star"
        />
        <Rating.Item
          variant="star-2"
          className="bg-orange-400"
          name="s-xl"
          aria-label="5 star"
        />
      </Rating>
    </div>
  ),
};

export const WithHidden: Story = {
  render: () => (
    <Rating size="lg">
      <Rating.Item hidden name="hidden-rating" aria-label="clear" />
      <Rating.Item variant="star-2" name="hidden-rating" aria-label="1 star" />
      <Rating.Item
        variant="star-2"
        name="hidden-rating"
        defaultChecked
        aria-label="2 star"
      />
      <Rating.Item variant="star-2" name="hidden-rating" aria-label="3 star" />
      <Rating.Item variant="star-2" name="hidden-rating" aria-label="4 star" />
      <Rating.Item variant="star-2" name="hidden-rating" aria-label="5 star" />
    </Rating>
  ),
};

export const HalfStars: Story = {
  render: () => (
    <Rating size="lg" ratingHalf>
      <Rating.Item hidden name="half-rating" aria-label="clear" />
      <Rating.Item
        variant="star-2"
        half={1}
        className="bg-green-500"
        name="half-rating"
        aria-label="0.5 star"
      />
      <Rating.Item
        variant="star-2"
        half={2}
        className="bg-green-500"
        name="half-rating"
        aria-label="1 star"
      />
      <Rating.Item
        variant="star-2"
        half={1}
        className="bg-green-500"
        name="half-rating"
        defaultChecked
        aria-label="1.5 star"
      />
      <Rating.Item
        variant="star-2"
        half={2}
        className="bg-green-500"
        name="half-rating"
        aria-label="2 star"
      />
      <Rating.Item
        variant="star-2"
        half={1}
        className="bg-green-500"
        name="half-rating"
        aria-label="2.5 star"
      />
      <Rating.Item
        variant="star-2"
        half={2}
        className="bg-green-500"
        name="half-rating"
        aria-label="3 star"
      />
      <Rating.Item
        variant="star-2"
        half={1}
        className="bg-green-500"
        name="half-rating"
        aria-label="3.5 star"
      />
      <Rating.Item
        variant="star-2"
        half={2}
        className="bg-green-500"
        name="half-rating"
        aria-label="4 star"
      />
      <Rating.Item
        variant="star-2"
        half={1}
        className="bg-green-500"
        name="half-rating"
        aria-label="4.5 star"
      />
      <Rating.Item
        variant="star-2"
        half={2}
        className="bg-green-500"
        name="half-rating"
        aria-label="5 star"
      />
    </Rating>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-fit">
      <legend className="fieldset-legend">Rate your experience</legend>
      <Rating>
        <Rating.Item name="fieldset-rating" aria-label="1 star" />
        <Rating.Item name="fieldset-rating" aria-label="2 star" />
        <Rating.Item name="fieldset-rating" aria-label="3 star" />
        <Rating.Item name="fieldset-rating" aria-label="4 star" />
        <Rating.Item
          name="fieldset-rating"
          defaultChecked
          aria-label="5 star"
        />
      </Rating>
    </fieldset>
  ),
};

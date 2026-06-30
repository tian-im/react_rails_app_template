import type { Meta, StoryObj } from "@storybook/react";
import Card from "../Card";

const meta: Meta<typeof Card> = {
  title: "UI/Card",
  component: Card,
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card className="w-96 bg-base-100 shadow-sm">
      <figure>
        <img
          src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          alt="Shoes"
        />
      </figure>
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <Card.Actions className="justify-end">
          <button className="btn btn-primary">Buy Now</button>
        </Card.Actions>
      </Card.Body>
    </Card>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="grid gap-6">
      <Card className="w-96 bg-base-100 shadow-sm" size="xs">
        <Card.Body>
          <Card.Title>Xsmall Card</Card.Title>
          <p>
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>
          <Card.Actions className="justify-end">
            <button className="btn btn-primary">Buy Now</button>
          </Card.Actions>
        </Card.Body>
      </Card>
      <Card className="w-96 bg-base-100 shadow-sm" size="sm">
        <Card.Body>
          <Card.Title>Small Card</Card.Title>
          <p>
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>
          <Card.Actions className="justify-end">
            <button className="btn btn-primary">Buy Now</button>
          </Card.Actions>
        </Card.Body>
      </Card>
      <Card className="w-96 bg-base-100 shadow-sm">
        <Card.Body>
          <Card.Title>Medium Card</Card.Title>
          <p>
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>
          <Card.Actions className="justify-end">
            <button className="btn btn-primary">Buy Now</button>
          </Card.Actions>
        </Card.Body>
      </Card>
      <Card className="w-96 bg-base-100 shadow-sm" size="lg">
        <Card.Body>
          <Card.Title>Large Card</Card.Title>
          <p>
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>
          <Card.Actions className="justify-end">
            <button className="btn btn-primary">Buy Now</button>
          </Card.Actions>
        </Card.Body>
      </Card>
      <Card className="w-96 bg-base-100 shadow-sm" size="xl">
        <Card.Body>
          <Card.Title>Xlarge Card</Card.Title>
          <p>
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>
          <Card.Actions className="justify-end">
            <button className="btn btn-primary">Buy Now</button>
          </Card.Actions>
        </Card.Body>
      </Card>
    </div>
  ),
};

export const WithBorder: Story = {
  render: () => (
    <Card className="w-96 bg-base-100" border>
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <Card.Actions className="justify-end">
          <button className="btn btn-primary">Buy Now</button>
        </Card.Actions>
      </Card.Body>
    </Card>
  ),
};

export const WithDash: Story = {
  render: () => (
    <Card className="w-96 bg-base-100" dash>
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <Card.Actions className="justify-end">
          <button className="btn btn-primary">Buy Now</button>
        </Card.Actions>
      </Card.Body>
    </Card>
  ),
};

export const WithBadge: Story = {
  render: () => (
    <Card className="w-96 bg-base-100 shadow-sm">
      <figure>
        <img
          src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          alt="Shoes"
        />
      </figure>
      <Card.Body>
        <Card.Title>
          Card Title
          <div className="badge badge-secondary">NEW</div>
        </Card.Title>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <Card.Actions className="justify-end">
          <div className="badge badge-outline">Fashion</div>
          <div className="badge badge-outline">Products</div>
        </Card.Actions>
      </Card.Body>
    </Card>
  ),
};

export const BottomImage: Story = {
  render: () => (
    <Card className="w-96 bg-base-100 shadow-sm">
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
      </Card.Body>
      <figure>
        <img
          src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          alt="Shoes"
        />
      </figure>
    </Card>
  ),
};

export const Centered: Story = {
  render: () => (
    <Card className="w-96 bg-base-100 shadow-sm">
      <figure className="px-10 pt-10">
        <img
          src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          alt="Shoes"
          className="rounded-box"
        />
      </figure>
      <Card.Body className="items-center text-center">
        <Card.Title>Card Title</Card.Title>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <Card.Actions>
          <button className="btn btn-primary">Buy Now</button>
        </Card.Actions>
      </Card.Body>
    </Card>
  ),
};

export const ImageFull: Story = {
  render: () => (
    <Card className="w-96 bg-base-100 shadow-sm" imageFull>
      <figure>
        <img
          src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          alt="Shoes"
        />
      </figure>
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <Card.Actions className="justify-end">
          <button className="btn btn-primary">Buy Now</button>
        </Card.Actions>
      </Card.Body>
    </Card>
  ),
};

export const NoImage: Story = {
  render: () => (
    <Card className="w-96 bg-base-100 shadow-sm">
      <Card.Body>
        <Card.Title>Card title!</Card.Title>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <Card.Actions className="justify-end">
          <button className="btn btn-primary">Buy Now</button>
        </Card.Actions>
      </Card.Body>
    </Card>
  ),
};

export const WithCustomColor: Story = {
  render: () => (
    <Card className="w-96 bg-primary text-primary-content">
      <Card.Body>
        <Card.Title>Card title!</Card.Title>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <Card.Actions className="justify-end">
          <button className="btn">Buy Now</button>
        </Card.Actions>
      </Card.Body>
    </Card>
  ),
};

export const CenteredNeutral: Story = {
  render: () => (
    <Card className="w-96 bg-neutral text-neutral-content">
      <Card.Body className="items-center text-center">
        <Card.Title>Cookies!</Card.Title>
        <p>We are using cookies for no reason.</p>
        <Card.Actions className="justify-end">
          <button className="btn btn-primary">Accept</button>
          <button className="btn btn-ghost">Deny</button>
        </Card.Actions>
      </Card.Body>
    </Card>
  ),
};

export const ActionOnTop: Story = {
  render: () => (
    <Card className="w-96 bg-base-100 shadow-sm">
      <Card.Body>
        <Card.Actions className="justify-end">
          <button className="btn btn-square btn-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </Card.Actions>
        <p>We are using cookies for no reason.</p>
      </Card.Body>
    </Card>
  ),
};

export const SideImage: Story = {
  render: () => (
    <Card className="bg-base-100 shadow-sm" side>
      <figure>
        <img
          src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
          alt="Movie"
        />
      </figure>
      <Card.Body>
        <Card.Title>New movie is released!</Card.Title>
        <p>Click the button to watch on Jetflix app.</p>
        <Card.Actions className="justify-end">
          <button className="btn btn-primary">Watch</button>
        </Card.Actions>
      </Card.Body>
    </Card>
  ),
};

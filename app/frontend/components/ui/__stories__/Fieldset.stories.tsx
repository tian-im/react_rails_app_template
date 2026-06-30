import type { Meta, StoryObj } from "@storybook/react";
import Fieldset from "../Fieldset";
import Input from "../Input";
import Button from "../Button";

const meta: Meta<typeof Fieldset> = {
  title: "UI/Fieldset",
  component: Fieldset,
};

export default meta;
type Story = StoryObj<typeof Fieldset>;

export const Default: Story = {
  render: () => (
    <Fieldset className="w-xs">
      <Fieldset.Legend>Page title</Fieldset.Legend>
      <Input placeholder="My awesome page" />
      <Fieldset.Label>
        You can edit page title later on from settings
      </Fieldset.Label>
    </Fieldset>
  ),
};

export const WithBackground: Story = {
  render: () => (
    <Fieldset className="w-xs bg-base-200 border border-base-300 p-4 rounded-box">
      <Fieldset.Legend>Page title</Fieldset.Legend>
      <Input placeholder="My awesome page" />
      <Fieldset.Label>
        You can edit page title later on from settings
      </Fieldset.Label>
    </Fieldset>
  ),
};

export const MultipleInputs: Story = {
  render: () => (
    <Fieldset className="w-xs bg-base-200 border border-base-300 p-4 rounded-box">
      <Fieldset.Legend>Page details</Fieldset.Legend>
      <Fieldset.Label as="label" htmlFor="title">
        Title
      </Fieldset.Label>
      <Input id="title" placeholder="My awesome page" />
      <Fieldset.Label as="label" htmlFor="slug">
        Slug
      </Fieldset.Label>
      <Input id="slug" placeholder="my-awesome-page" />
      <Fieldset.Label as="label" htmlFor="author">
        Author
      </Fieldset.Label>
      <Input id="author" placeholder="Name" />
    </Fieldset>
  ),
};

export const WithJoinItems: Story = {
  render: () => (
    <Fieldset className="w-xs bg-base-200 border border-base-300 p-4 rounded-box">
      <Fieldset.Legend>Settings</Fieldset.Legend>
      <div className="join">
        <Input className="join-item" placeholder="Product name" />
        <Button className="join-item">save</Button>
      </div>
    </Fieldset>
  ),
};

export const LoginForm: Story = {
  render: () => (
    <Fieldset className="w-xs bg-base-200 border border-base-300 p-4 rounded-box">
      <Fieldset.Legend>Login</Fieldset.Legend>
      <Fieldset.Label as="label" htmlFor="email">
        Email
      </Fieldset.Label>
      <Input id="email" type="email" placeholder="Email" />
      <Fieldset.Label as="label" htmlFor="password">
        Password
      </Fieldset.Label>
      <Input id="password" type="password" placeholder="Password" />
      <Button color="neutral" className="mt-4">
        Login
      </Button>
    </Fieldset>
  ),
};

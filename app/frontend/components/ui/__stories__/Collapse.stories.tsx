import type { Meta, StoryObj } from "@storybook/react";
import Collapse from "../Collapse";

const meta: Meta<typeof Collapse> = {
  title: "UI/Collapse",
  component: Collapse,
};

export default meta;
type Story = StoryObj<typeof Collapse>;

export const Focus: Story = {
  render: () => (
    <Collapse tabIndex={0} className="bg-base-100 border border-base-300">
      <Collapse.Title className="font-semibold">
        How do I create an account?
      </Collapse.Title>
      <Collapse.Content className="text-sm">
        Click the "Sign Up" button in the top right corner and follow the
        registration process.
      </Collapse.Content>
    </Collapse>
  ),
};

export const Checkbox: Story = {
  render: () => (
    <Collapse className="bg-base-100 border border-base-300">
      <input type="checkbox" autoComplete="off" />
      <Collapse.Title className="font-semibold">
        How do I create an account?
      </Collapse.Title>
      <Collapse.Content className="text-sm">
        Click the "Sign Up" button in the top right corner and follow the
        registration process.
      </Collapse.Content>
    </Collapse>
  ),
};

export const WithArrow: Story = {
  render: () => (
    <Collapse tabIndex={0} arrow className="bg-base-100 border border-base-300">
      <Collapse.Title className="font-semibold">
        How do I create an account?
      </Collapse.Title>
      <Collapse.Content className="text-sm">
        Click the "Sign Up" button in the top right corner and follow the
        registration process.
      </Collapse.Content>
    </Collapse>
  ),
};

export const WithPlus: Story = {
  render: () => (
    <Collapse tabIndex={0} plus className="bg-base-100 border border-base-300">
      <Collapse.Title className="font-semibold">
        How do I create an account?
      </Collapse.Title>
      <Collapse.Content className="text-sm">
        Click the "Sign Up" button in the top right corner and follow the
        registration process.
      </Collapse.Content>
    </Collapse>
  ),
};

export const ForceOpen: Story = {
  render: () => (
    <Collapse open tabIndex={0} className="bg-base-100 border border-base-300">
      <Collapse.Title className="font-semibold">
        I have collapse-open class
      </Collapse.Title>
      <Collapse.Content className="text-sm">
        Click the "Sign Up" button in the top right corner and follow the
        registration process.
      </Collapse.Content>
    </Collapse>
  ),
};

export const ForceClose: Story = {
  render: () => (
    <Collapse close tabIndex={0} className="bg-base-100 border border-base-300">
      <Collapse.Title className="font-semibold">
        I have collapse-close class
      </Collapse.Title>
      <Collapse.Content className="text-sm">
        Click the "Sign Up" button in the top right corner and follow the
        registration process.
      </Collapse.Content>
    </Collapse>
  ),
};

export const WithoutBorder: Story = {
  render: () => (
    <Collapse tabIndex={0}>
      <Collapse.Title className="font-semibold">
        How do I create an account?
      </Collapse.Title>
      <Collapse.Content className="text-sm">
        Click the "Sign Up" button in the top right corner and follow the
        registration process.
      </Collapse.Content>
    </Collapse>
  ),
};

export const DetailsSummary: Story = {
  render: () => (
    <details className="collapse bg-base-100 border border-base-300">
      <summary className="collapse-title font-semibold">
        How do I create an account?
      </summary>
      <div className="collapse-content text-sm">
        Click the "Sign Up" button in the top right corner and follow the
        registration process.
      </div>
    </details>
  ),
};

import type { Meta, StoryObj } from "@storybook/react";
import Accordion from "../Accordion";

const meta: Meta<typeof Accordion> = {
  title: "UI/Accordion",
  component: Accordion,
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const RadioInputs: Story = {
  render: () => (
    <>
      <Accordion
        name="my-accordion-1"
        defaultChecked
        className="bg-base-100 border border-base-300"
      >
        <Accordion.Title className="font-semibold">
          How do I create an account?
        </Accordion.Title>
        <Accordion.Content className="text-sm">
          Click the &quot;Sign Up&quot; button in the top right corner and
          follow the registration process.
        </Accordion.Content>
      </Accordion>
      <Accordion
        name="my-accordion-1"
        className="bg-base-100 border border-base-300"
      >
        <Accordion.Title className="font-semibold">
          I forgot my password. What should I do?
        </Accordion.Title>
        <Accordion.Content className="text-sm">
          Click on &quot;Forgot Password&quot; on the login page and follow the
          instructions sent to your email.
        </Accordion.Content>
      </Accordion>
      <Accordion
        name="my-accordion-1"
        className="bg-base-100 border border-base-300"
      >
        <Accordion.Title className="font-semibold">
          How do I update my profile information?
        </Accordion.Title>
        <Accordion.Content className="text-sm">
          Go to &quot;My Account&quot; settings and select &quot;Edit
          Profile&quot; to make changes.
        </Accordion.Content>
      </Accordion>
    </>
  ),
};

export const WithArrow: Story = {
  render: () => (
    <>
      <Accordion
        name="my-accordion-2"
        arrow
        defaultChecked
        className="bg-base-100 border border-base-300"
      >
        <Accordion.Title className="font-semibold">
          How do I create an account?
        </Accordion.Title>
        <Accordion.Content className="text-sm">
          Click the &quot;Sign Up&quot; button in the top right corner and
          follow the registration process.
        </Accordion.Content>
      </Accordion>
      <Accordion
        name="my-accordion-2"
        arrow
        className="bg-base-100 border border-base-300"
      >
        <Accordion.Title className="font-semibold">
          I forgot my password. What should I do?
        </Accordion.Title>
        <Accordion.Content className="text-sm">
          Click on &quot;Forgot Password&quot; on the login page and follow the
          instructions sent to your email.
        </Accordion.Content>
      </Accordion>
      <Accordion
        name="my-accordion-2"
        arrow
        className="bg-base-100 border border-base-300"
      >
        <Accordion.Title className="font-semibold">
          How do I update my profile information?
        </Accordion.Title>
        <Accordion.Content className="text-sm">
          Go to &quot;My Account&quot; settings and select &quot;Edit
          Profile&quot; to make changes.
        </Accordion.Content>
      </Accordion>
    </>
  ),
};

export const WithPlus: Story = {
  render: () => (
    <>
      <Accordion
        name="my-accordion-3"
        plus
        defaultChecked
        className="bg-base-100 border border-base-300"
      >
        <Accordion.Title className="font-semibold">
          How do I create an account?
        </Accordion.Title>
        <Accordion.Content className="text-sm">
          Click the &quot;Sign Up&quot; button in the top right corner and
          follow the registration process.
        </Accordion.Content>
      </Accordion>
      <Accordion
        name="my-accordion-3"
        plus
        className="bg-base-100 border border-base-300"
      >
        <Accordion.Title className="font-semibold">
          I forgot my password. What should I do?
        </Accordion.Title>
        <Accordion.Content className="text-sm">
          Click on &quot;Forgot Password&quot; on the login page and follow the
          instructions sent to your email.
        </Accordion.Content>
      </Accordion>
      <Accordion
        name="my-accordion-3"
        plus
        className="bg-base-100 border border-base-300"
      >
        <Accordion.Title className="font-semibold">
          How do I update my profile information?
        </Accordion.Title>
        <Accordion.Content className="text-sm">
          Go to &quot;My Account&quot; settings and select &quot;Edit
          Profile&quot; to make changes.
        </Accordion.Content>
      </Accordion>
    </>
  ),
};

export const WithJoin: Story = {
  render: () => (
    <div className="join join-vertical bg-base-100">
      <Accordion
        name="my-accordion-4"
        arrow
        defaultChecked
        className="join-item border border-base-300"
      >
        <Accordion.Title className="font-semibold">
          How do I create an account?
        </Accordion.Title>
        <Accordion.Content className="text-sm">
          Click the &quot;Sign Up&quot; button in the top right corner and
          follow the registration process.
        </Accordion.Content>
      </Accordion>
      <Accordion
        name="my-accordion-4"
        arrow
        className="join-item border border-base-300"
      >
        <Accordion.Title className="font-semibold">
          I forgot my password. What should I do?
        </Accordion.Title>
        <Accordion.Content className="text-sm">
          Click on &quot;Forgot Password&quot; on the login page and follow the
          instructions sent to your email.
        </Accordion.Content>
      </Accordion>
      <Accordion
        name="my-accordion-4"
        arrow
        className="join-item border border-base-300"
      >
        <Accordion.Title className="font-semibold">
          How do I update my profile information?
        </Accordion.Title>
        <Accordion.Content className="text-sm">
          Go to &quot;My Account&quot; settings and select &quot;Edit
          Profile&quot; to make changes.
        </Accordion.Content>
      </Accordion>
    </div>
  ),
};

export const Details: Story = {
  render: () => (
    <>
      <details
        className="collapse bg-base-100 border border-base-300"
        name="my-accordion-det-1"
        open
      >
        <summary className="collapse-title font-semibold">
          How do I create an account?
        </summary>
        <div className="collapse-content text-sm">
          Click the &quot;Sign Up&quot; button in the top right corner and
          follow the registration process.
        </div>
      </details>
      <details
        className="collapse bg-base-100 border border-base-300"
        name="my-accordion-det-1"
      >
        <summary className="collapse-title font-semibold">
          I forgot my password. What should I do?
        </summary>
        <div className="collapse-content text-sm">
          Click on &quot;Forgot Password&quot; on the login page and follow the
          instructions sent to your email.
        </div>
      </details>
      <details
        className="collapse bg-base-100 border border-base-300"
        name="my-accordion-det-1"
      >
        <summary className="collapse-title font-semibold">
          How do I update my profile information?
        </summary>
        <div className="collapse-content text-sm">
          Go to &quot;My Account&quot; settings and select &quot;Edit
          Profile&quot; to make changes.
        </div>
      </details>
    </>
  ),
};

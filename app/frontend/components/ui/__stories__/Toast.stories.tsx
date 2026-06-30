import type { Meta, StoryObj } from "@storybook/react";
import Toast from "../Toast";

const meta: Meta<typeof Toast> = {
  title: "UI/Toast",
  component: Toast,
};

export default meta;
type Story = StoryObj<typeof Toast>;

const Wrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="w-full h-64 relative border border-base-300 rounded-box bg-base-200/50">
    {children}
  </div>
);

export const Default: Story = {
  render: () => (
    <Wrapper>
      <Toast>
        <div className="alert alert-info">
          <span>New message arrived.</span>
        </div>
      </Toast>
    </Wrapper>
  ),
};

export const TopStart: Story = {
  render: () => (
    <Wrapper>
      <Toast horizontal="start" vertical="top">
        <div className="alert alert-info">
          <span>New mail arrived.</span>
        </div>
        <div className="alert alert-success">
          <span>Message sent successfully.</span>
        </div>
      </Toast>
    </Wrapper>
  ),
};

export const TopCenter: Story = {
  render: () => (
    <Wrapper>
      <Toast horizontal="center" vertical="top">
        <div className="alert alert-info">
          <span>New mail arrived.</span>
        </div>
        <div className="alert alert-success">
          <span>Message sent successfully.</span>
        </div>
      </Toast>
    </Wrapper>
  ),
};

export const TopEnd: Story = {
  render: () => (
    <Wrapper>
      <Toast horizontal="end" vertical="top">
        <div className="alert alert-info">
          <span>New mail arrived.</span>
        </div>
        <div className="alert alert-success">
          <span>Message sent successfully.</span>
        </div>
      </Toast>
    </Wrapper>
  ),
};

export const MiddleStart: Story = {
  render: () => (
    <Wrapper>
      <Toast horizontal="start" vertical="middle">
        <div className="alert alert-info">
          <span>New mail arrived.</span>
        </div>
        <div className="alert alert-success">
          <span>Message sent successfully.</span>
        </div>
      </Toast>
    </Wrapper>
  ),
};

export const MiddleCenter: Story = {
  render: () => (
    <Wrapper>
      <Toast horizontal="center" vertical="middle">
        <div className="alert alert-info">
          <span>New mail arrived.</span>
        </div>
        <div className="alert alert-success">
          <span>Message sent successfully.</span>
        </div>
      </Toast>
    </Wrapper>
  ),
};

export const MiddleEnd: Story = {
  render: () => (
    <Wrapper>
      <Toast horizontal="end" vertical="middle">
        <div className="alert alert-info">
          <span>New mail arrived.</span>
        </div>
        <div className="alert alert-success">
          <span>Message sent successfully.</span>
        </div>
      </Toast>
    </Wrapper>
  ),
};

export const BottomStart: Story = {
  render: () => (
    <Wrapper>
      <Toast horizontal="start">
        <div className="alert alert-info">
          <span>New mail arrived.</span>
        </div>
        <div className="alert alert-success">
          <span>Message sent successfully.</span>
        </div>
      </Toast>
    </Wrapper>
  ),
};

export const BottomCenter: Story = {
  render: () => (
    <Wrapper>
      <Toast horizontal="center">
        <div className="alert alert-info">
          <span>New mail arrived.</span>
        </div>
        <div className="alert alert-success">
          <span>Message sent successfully.</span>
        </div>
      </Toast>
    </Wrapper>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-fit">
      <legend className="fieldset-legend">Notifications</legend>
      <div className="w-64 h-48 relative border border-base-200 rounded-box bg-base-200/50">
        <Toast horizontal="start" vertical="top">
          <div className="alert alert-info text-sm">
            <span>New message</span>
          </div>
        </Toast>
        <Toast>
          <div className="alert alert-success text-sm">
            <span>Saved</span>
          </div>
        </Toast>
      </div>
    </fieldset>
  ),
};

import type { Meta, StoryObj } from "@storybook/react";
import Steps from "../Steps";

const meta: Meta<typeof Steps> = {
  title: "UI/Steps",
  component: Steps,
};

export default meta;
type Story = StoryObj<typeof Steps>;

export const Horizontal: Story = {
  render: () => (
    <Steps>
      <Steps.Item color="primary">Register</Steps.Item>
      <Steps.Item color="primary">Choose plan</Steps.Item>
      <Steps.Item>Purchase</Steps.Item>
      <Steps.Item>Receive Product</Steps.Item>
    </Steps>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Steps vertical>
      <Steps.Item color="primary">Register</Steps.Item>
      <Steps.Item color="primary">Choose plan</Steps.Item>
      <Steps.Item>Purchase</Steps.Item>
      <Steps.Item>Receive Product</Steps.Item>
    </Steps>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <Steps>
      <Steps.Item color="neutral">
        <Steps.Icon>😕</Steps.Icon>
        Step 1
      </Steps.Item>
      <Steps.Item color="neutral">
        <Steps.Icon>😃</Steps.Icon>
        Step 2
      </Steps.Item>
      <Steps.Item>
        <Steps.Icon>😍</Steps.Icon>
        Step 3
      </Steps.Item>
    </Steps>
  ),
};

export const WithDataContent: Story = {
  render: () => (
    <Steps>
      <Steps.Item color="neutral" data-content="?">
        Step 1
      </Steps.Item>
      <Steps.Item color="neutral" data-content="!">
        Step 2
      </Steps.Item>
      <Steps.Item color="neutral" data-content="✓">
        Step 3
      </Steps.Item>
      <Steps.Item color="neutral" data-content="✕">
        Step 4
      </Steps.Item>
      <Steps.Item color="neutral" data-content="★">
        Step 5
      </Steps.Item>
      <Steps.Item color="neutral" data-content="">
        Step 6
      </Steps.Item>
      <Steps.Item color="neutral" data-content="●">
        Step 7
      </Steps.Item>
    </Steps>
  ),
};

export const CustomColors: Story = {
  render: () => (
    <Steps>
      <Steps.Item color="info">Fly to moon</Steps.Item>
      <Steps.Item color="info">Shrink the moon</Steps.Item>
      <Steps.Item color="info">Grab the moon</Steps.Item>
      <Steps.Item data-content="?" color="error">
        Sit on toilet
      </Steps.Item>
    </Steps>
  ),
};

export const Scrollable: Story = {
  render: () => (
    <div className="overflow-x-auto">
      <Steps>
        <Steps.Item>start</Steps.Item>
        <Steps.Item color="secondary">2</Steps.Item>
        <Steps.Item color="secondary">3</Steps.Item>
        <Steps.Item color="secondary">4</Steps.Item>
        <Steps.Item>5</Steps.Item>
        <Steps.Item color="accent">6</Steps.Item>
        <Steps.Item color="accent">7</Steps.Item>
        <Steps.Item>8</Steps.Item>
        <Steps.Item color="error">9</Steps.Item>
        <Steps.Item color="error">10</Steps.Item>
        <Steps.Item>11</Steps.Item>
        <Steps.Item>12</Steps.Item>
        <Steps.Item color="warning">13</Steps.Item>
        <Steps.Item color="warning">14</Steps.Item>
        <Steps.Item>15</Steps.Item>
        <Steps.Item color="neutral">16</Steps.Item>
        <Steps.Item color="neutral">17</Steps.Item>
        <Steps.Item color="neutral">18</Steps.Item>
        <Steps.Item color="neutral">19</Steps.Item>
        <Steps.Item color="neutral">20</Steps.Item>
        <Steps.Item color="neutral">21</Steps.Item>
        <Steps.Item color="neutral">22</Steps.Item>
        <Steps.Item color="neutral">23</Steps.Item>
        <Steps.Item color="neutral">end</Steps.Item>
      </Steps>
    </div>
  ),
};

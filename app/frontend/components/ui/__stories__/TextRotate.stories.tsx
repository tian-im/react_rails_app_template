import type { Meta, StoryObj } from "@storybook/react";
import TextRotate from "../TextRotate";

const meta: Meta<typeof TextRotate> = {
  title: "UI/TextRotate",
  component: TextRotate,
};

export default meta;
type Story = StoryObj<typeof TextRotate>;

export const ThreeWords: Story = {
  render: () => (
    <TextRotate>
      <span>
        <span>ONE</span>
        <span>TWO</span>
        <span>THREE</span>
      </span>
    </TextRotate>
  ),
};

export const SixWords: Story = {
  render: () => (
    <TextRotate className="max-md:text-3xl text-7xl font-title">
      <span className="justify-items-center">
        <span>DESIGN</span>
        <span>DEVELOP</span>
        <span>DEPLOY</span>
        <span>SCALE</span>
        <span>MAINTAIN</span>
        <span>REPEAT</span>
      </span>
    </TextRotate>
  ),
};

export const InSentence: Story = {
  render: () => (
    <span>
      Providing AI Agents for
      <TextRotate>
        <span>
          <span className="bg-teal-400 text-teal-800 px-2">Designers</span>
          <span className="bg-red-400 text-red-800 px-2">Developers</span>
          <span className="bg-blue-400 text-blue-800 px-2">Managers</span>
        </span>
      </TextRotate>
    </span>
  ),
};

export const CustomDuration: Story = {
  render: () => (
    <TextRotate className="max-md:text-3xl text-7xl font-title duration-6000">
      <span className="justify-items-center">
        <span>BLAZING</span>
        <span className="font-bold italic px-2">FAST ▶︎▶︎</span>
      </span>
    </TextRotate>
  ),
};

export const CustomLineHeight: Story = {
  render: () => (
    <TextRotate className="max-md:text-3xl text-7xl font-title leading-[2]">
      <span className="justify-items-center">
        <span>📐 DESIGN</span>
        <span>⌨️ DEVELOP</span>
        <span>🌎 DEPLOY</span>
        <span>🌱 SCALE</span>
        <span>🔧 MAINTAIN</span>
        <span>♻️ REPEAT</span>
      </span>
    </TextRotate>
  ),
};

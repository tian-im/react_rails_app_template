import type { Meta, StoryObj } from "@storybook/react";
import Chat from "../Chat";

const meta: Meta<typeof Chat> = {
  title: "UI/Chat",
  component: Chat,
};

export default meta;
type Story = StoryObj<typeof Chat>;

export const ChatStartEnd: Story = {
  render: () => (
    <div className="w-full">
      <Chat placement="start">
        <Chat.Bubble>
          It&apos;s over Anakin, <br />I have the high ground.
        </Chat.Bubble>
      </Chat>
      <Chat placement="end">
        <Chat.Bubble>You underestimate my power!</Chat.Bubble>
      </Chat>
    </div>
  ),
};

export const WithImage: Story = {
  render: () => (
    <div className="w-full">
      <Chat placement="start">
        <Chat.Image>
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img
                alt="Obi-Wan"
                src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp"
              />
            </div>
          </div>
        </Chat.Image>
        <Chat.Bubble>
          It was said that you would, destroy the Sith, not join them.
        </Chat.Bubble>
      </Chat>
      <Chat placement="start">
        <Chat.Image>
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img
                alt="Obi-Wan"
                src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp"
              />
            </div>
          </div>
        </Chat.Image>
        <Chat.Bubble>
          It was you who would bring balance to the Force
        </Chat.Bubble>
      </Chat>
      <Chat placement="start">
        <Chat.Image>
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img
                alt="Obi-Wan"
                src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp"
              />
            </div>
          </div>
        </Chat.Image>
        <Chat.Bubble>Not leave it in Darkness</Chat.Bubble>
      </Chat>
    </div>
  ),
};

export const WithHeaderFooter: Story = {
  render: () => (
    <div className="w-full">
      <Chat placement="start">
        <Chat.Header>
          Obi-Wan Kenobi
          <time className="text-xs opacity-50">12:45</time>
        </Chat.Header>
        <Chat.Bubble>You were the Chosen One!</Chat.Bubble>
        <Chat.Footer className="opacity-50">Delivered</Chat.Footer>
      </Chat>
      <Chat placement="end">
        <Chat.Header>
          Anakin
          <time className="text-xs opacity-50">12:46</time>
        </Chat.Header>
        <Chat.Bubble>I hate you!</Chat.Bubble>
        <Chat.Footer className="opacity-50">Seen at 12:46</Chat.Footer>
      </Chat>
    </div>
  ),
};

export const WithImageHeaderFooter: Story = {
  render: () => (
    <div className="w-full">
      <Chat placement="start">
        <Chat.Image>
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img
                alt="Obi-Wan"
                src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp"
              />
            </div>
          </div>
        </Chat.Image>
        <Chat.Header>
          Obi-Wan Kenobi
          <time className="text-xs opacity-50">12:45</time>
        </Chat.Header>
        <Chat.Bubble>You were the Chosen One!</Chat.Bubble>
        <Chat.Footer className="opacity-50">Delivered</Chat.Footer>
      </Chat>
      <Chat placement="end">
        <Chat.Image>
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img
                alt="Anakin"
                src="https://img.daisyui.com/images/profile/demo/anakeen@192.webp"
              />
            </div>
          </div>
        </Chat.Image>
        <Chat.Header>
          Anakin
          <time className="text-xs opacity-50">12:46</time>
        </Chat.Header>
        <Chat.Bubble>I hate you!</Chat.Bubble>
        <Chat.Footer className="opacity-50">Seen at 12:46</Chat.Footer>
      </Chat>
    </div>
  ),
};

export const BubbleColors: Story = {
  render: () => (
    <div className="w-full">
      <Chat placement="start">
        <Chat.Bubble color="primary">What kind of nonsense is this</Chat.Bubble>
      </Chat>
      <Chat placement="start">
        <Chat.Bubble color="secondary">
          Put me on the Council and not make me a Master!??
        </Chat.Bubble>
      </Chat>
      <Chat placement="start">
        <Chat.Bubble color="accent">
          That&apos;s never been done in the history of the Jedi.
        </Chat.Bubble>
      </Chat>
      <Chat placement="start">
        <Chat.Bubble color="neutral">It&apos;s insulting!</Chat.Bubble>
      </Chat>
      <Chat placement="end">
        <Chat.Bubble color="info">Calm down, Anakin.</Chat.Bubble>
      </Chat>
      <Chat placement="end">
        <Chat.Bubble color="success">
          You have been given a great honor.
        </Chat.Bubble>
      </Chat>
      <Chat placement="end">
        <Chat.Bubble color="warning">
          To be on the Council at your age.
        </Chat.Bubble>
      </Chat>
      <Chat placement="end">
        <Chat.Bubble color="error">
          It&apos;s never happened before.
        </Chat.Bubble>
      </Chat>
    </div>
  ),
};

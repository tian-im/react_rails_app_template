import type { Meta, StoryObj } from "@storybook/react";
import Hero from "../Hero";

const meta: Meta<typeof Hero> = {
  title: "UI/Hero",
  component: Hero,
};

export default meta;
type Story = StoryObj<typeof Hero>;

export const Centered: Story = {
  render: () => (
    <Hero className="min-h-[30rem] rounded bg-base-200">
      <Hero.Content className="text-center">
        <div className="max-w-md">
          <h3 className="text-5xl font-bold">Hello there</h3>
          <p className="py-6">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
            a id nisi.
          </p>
          <button className="btn btn-primary">Get Started</button>
        </div>
      </Hero.Content>
    </Hero>
  ),
};

export const WithFigure: Story = {
  render: () => (
    <Hero className="min-h-[30rem] rounded bg-base-200">
      <Hero.Content className="flex-col lg:flex-row">
        <img
          src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
          className="max-w-sm rounded-lg shadow-2xl"
          alt="Tailwind CSS hero component"
        />
        <div>
          <h3 className="text-5xl font-bold">Box Office News!</h3>
          <p className="py-6">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
            a id nisi.
          </p>
          <button className="btn btn-primary">Get Started</button>
        </div>
      </Hero.Content>
    </Hero>
  ),
};

export const WithFigureReverse: Story = {
  render: () => (
    <Hero className="min-h-[30rem] rounded bg-base-200">
      <Hero.Content className="flex-col lg:flex-row-reverse">
        <img
          src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
          className="max-w-sm rounded-lg shadow-2xl"
          alt="Tailwind CSS hero component"
        />
        <div>
          <h3 className="text-5xl font-bold">Box Office News!</h3>
          <p className="py-6">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
            a id nisi.
          </p>
          <button className="btn btn-primary">Get Started</button>
        </div>
      </Hero.Content>
    </Hero>
  ),
};

export const WithForm: Story = {
  render: () => (
    <Hero className="min-h-[30rem] rounded bg-base-200">
      <Hero.Content className="flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h3 className="text-5xl font-bold">Login now!</h3>
          <p className="py-6">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
            a id nisi.
          </p>
        </div>
        <div className="card shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
          <div className="card-body">
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input type="email" className="input" placeholder="Email" />
              <label className="label">Password</label>
              <input type="password" className="input" placeholder="Password" />
              <div>
                <span className="link link-hover">Forgot password?</span>
              </div>
              <button className="btn btn-neutral mt-4">Login</button>
            </fieldset>
          </div>
        </div>
      </Hero.Content>
    </Hero>
  ),
};

export const WithOverlayImage: Story = {
  render: () => (
    <Hero
      className="min-h-[30rem] rounded"
      style={{
        backgroundImage:
          "url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp)",
      }}
    >
      <Hero.Overlay className="rounded" />
      <Hero.Content className="text-center text-neutral-content">
        <div className="max-w-md">
          <h3 className="mb-5 text-5xl font-bold">Hello there</h3>
          <p className="mb-5">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
            a id nisi.
          </p>
          <button className="btn btn-primary">Get Started</button>
        </div>
      </Hero.Content>
    </Hero>
  ),
};

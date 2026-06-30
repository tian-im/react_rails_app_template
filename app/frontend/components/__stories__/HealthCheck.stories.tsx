import type { Meta, StoryObj } from "@storybook/react";
import { useEffect } from "react";
import HealthCheck from "../HealthCheck";

const mockSuccess = {
  status: "ok",
  database: "connected",
  timestamp: new Date().toISOString(),
};

function LoadingDecorator(StoryFn: () => JSX.Element) {
  const orig = globalThis.setTimeout;
  globalThis.setTimeout = (() => 0) as typeof globalThis.setTimeout;
  useEffect(
    () => () => {
      globalThis.setTimeout = orig;
    },
    [],
  );
  return <StoryFn />;
}

function MockFetchDecorator(response: Response | Promise<never>) {
  return function Decorator(StoryFn: () => JSX.Element) {
    const orig = globalThis.fetch;
    globalThis.fetch = () => response;
    useEffect(
      () => () => {
        globalThis.fetch = orig;
      },
      [],
    );
    return <StoryFn />;
  };
}

const meta: Meta<typeof HealthCheck> = {
  title: "HealthCheck",
  component: HealthCheck,
};

export default meta;
type Story = StoryObj<typeof HealthCheck>;

export const Default: Story = {};

export const Loading: Story = {
  decorators: [LoadingDecorator],
};

export const Success: Story = {
  decorators: [
    MockFetchDecorator(
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockSuccess),
      } as Response),
    ),
  ],
};

export const ErrorState: Story = {
  decorators: [
    MockFetchDecorator(Promise.reject(new globalThis.Error("Network failure"))),
  ],
};

import React, { useEffect } from "react";
import type { Preview } from "@storybook/react";
import "../app/frontend/index.css";

function updateBodyForTheme(theme: string) {
  document.documentElement.setAttribute("data-theme", theme);
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--b1").trim();
  document.body.style.backgroundColor = bg ? `oklch(${bg})` : "";
  document.body.style.backgroundImage = "";
  document.body.style.margin = "0";
}

updateBodyForTheme("light");

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        method: 'alphabetical',
        order: [],
        locales: 'en-US',
      },
    },
  },
  globalTypes: {
    theme: {
      name: "Theme",
      description: "DaisyUI theme",
      defaultValue: "light",
      toolbar: {
        icon: "paintbrush",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
          { value: "cupcake", title: "Cupcake" },
          { value: "synthwave", title: "Synthwave" },
          { value: "retro", title: "Retro" },
          { value: "cyberpunk", title: "Cyberpunk" },
          { value: "valentine", title: "Valentine" },
          { value: "aqua", title: "Aqua" },
          { value: "dracula", title: "Dracula" },
          { value: "business", title: "Business" },
          { value: "night", title: "Night" },
          { value: "coffee", title: "Coffee" },
          { value: "dim", title: "Dim" },
          { value: "nord", title: "Nord" },
          { value: "sunset", title: "Sunset" },
        ],
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme || "light";
      useEffect(() => { updateBodyForTheme(theme); }, [theme]);
      return (
        <div data-theme={theme} className="flex min-h-screen items-center justify-center bg-base-100">
          <Story />
        </div>
      );
    },
  ],
};

export default preview;

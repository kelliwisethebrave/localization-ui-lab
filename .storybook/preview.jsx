import { definePreview } from "@storybook/react-vite";
import "@fontsource-variable/inter";
import "../src/index.css";

export default definePreview({
  addons: [],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});

import type { Preview } from "@storybook/react-vite";
// import '../src/lib/tailwind/theme.css'
import "bootstrap/dist/css/bootstrap.min.css"; // Import global bootstrap styles

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;

import type { Meta, StoryObj } from "@storybook/react-vite";
import { MyComponentOne } from "./my-component-one";

// More on default export: https://storybook.js.org/docs/react/writing-stories/introduction#default-export
const meta = {
  title: "My component one",
  component: MyComponentOne,
  // More on argTypes: https://storybook.js.org/docs/react/api/argtypes
  argTypes: {
    // label: { control: 'text' },
    // variant: { options: objectValuesToControls(AT_BUTTON_VARIANT).options },
    // onClick: { action: 'clicked' },
  },
} satisfies Meta<typeof MyComponentOne>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on args: https://storybook.js.org/docs/react/writing-stories/args
export const Regular: Story = {
  args: { isDanger: false },
};

// More on args: https://storybook.js.org/docs/react/writing-stories/args
export const Danger: Story = {
  args: { isDanger: true },
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { MyComponentTwo } from "./my-component-two";

// More on default export: https://storybook.js.org/docs/react/writing-stories/introduction#default-export
const meta = {
  title: "My component two",
  component: MyComponentTwo,
  // More on argTypes: https://storybook.js.org/docs/react/api/argtypes
  argTypes: {
    // label: { control: 'text' },
    // variant: { options: objectValuesToControls(AT_BUTTON_VARIANT).options },
    // onClick: { action: 'clicked' },
  },
} satisfies Meta<typeof MyComponentTwo>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on args: https://storybook.js.org/docs/react/writing-stories/args
export const Regular: Story = {
  args: { isSuccess: false },
};

// More on args: https://storybook.js.org/docs/react/writing-stories/args
export const Success: Story = {
  args: { isSuccess: true },
};

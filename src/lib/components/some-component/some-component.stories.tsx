import type { Meta, StoryObj } from '@storybook/react-vite'
import { objectValuesToControls } from '../../storybook-utils'
import { SomeComponent } from "./some-component";

// More on default export: https://storybook.js.org/docs/react/writing-stories/introduction#default-export
const meta = {
  title: 'MyComponent/MyComponent',
  component: SomeComponent,
  // More on argTypes: https://storybook.js.org/docs/react/api/argtypes
  argTypes: {
    // label: { control: 'text' },
    // variant: { options: objectValuesToControls(AT_BUTTON_VARIANT).options },
    // onClick: { action: 'clicked' },
  },
} satisfies Meta<typeof SomeComponent>

export default meta
type Story = StoryObj<typeof meta>

// More on args: https://storybook.js.org/docs/react/writing-stories/args
export const Regular: Story = {
  args: {
  },
}

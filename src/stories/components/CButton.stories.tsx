import type { Meta, StoryObj } from '@storybook/react-vite';
import CButton from '../../components/button/CButton';

const meta = {
  title: 'Components/CButton',
  component: CButton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Обёртка над Ant Design Button с общими классами Fox UI Kit и сохранением оригинальных props и ref.',
      },
    },
  },
  args: {
    children: 'Кнопка Fox',
  },
} satisfies Meta<typeof CButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { type: 'primary' },
};

export const Default: Story = {
  args: { type: 'default' },
};

export const Loading: Story = {
  args: { type: 'primary', loading: true },
};

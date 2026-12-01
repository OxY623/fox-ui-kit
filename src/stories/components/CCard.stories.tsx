import { AppstoreOutlined } from '@ant-design/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import CCard from '../../components/card/CCard';

const meta = {
  title: 'Components/CCard',
  component: CCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Обёртка над Ant Design Card с общими настройками заголовка и отступов.',
      },
    },
  },
  args: {
    title: 'Компоненты Fox',
    children: 'Карточка принимает стандартные props Ant Design и содержимое React.',
    style: { width: 360 },
  },
} satisfies Meta<typeof CCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithTitleIcon: Story = {
  args: {
    titleIcon: <AppstoreOutlined />,
    title: 'Библиотека компонентов',
  },
};

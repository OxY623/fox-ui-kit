import type { Preview } from '@storybook/react-vite'
import { ConfigProvider, theme } from 'antd'
import { BrowserRouter } from 'react-router-dom'
import '../src/index.css'

const preview: Preview = {
  decorators: [
    (Story) => (
      <ConfigProvider
        theme={{
          algorithm: theme.defaultAlgorithm,
          token: { colorPrimary: '#d65e37', borderRadius: 10 },
        }}
      >
        <BrowserRouter>
          <Story />
        </BrowserRouter>
      </ConfigProvider>
    ),
  ],
  parameters: {
    options: {
      storySort: {
        order: [
          'Fox UI Kit',
          'Components',
          'Disposition',
          'Inputs',
          'DATA DISPLAY',
          'Providers',
          'Errors',
          'Ready-to-use',
          'Example',
        ],
      },
    },
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
};

export default preview;
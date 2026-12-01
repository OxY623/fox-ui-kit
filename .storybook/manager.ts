import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Fox UI Kit',
    brandUrl: 'https://github.com/OxY623/fox-ui-kit',
    brandImage: 'fox.svg',
    brandTarget: '_blank',
    colorPrimary: '#d65e37',
    colorSecondary: '#d65e37',
    appBg: '#f7f6f2',
    appContentBg: '#fffefb',
    appBorderColor: '#ece6de',
    appBorderRadius: 12,
  }),
});

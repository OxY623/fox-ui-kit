# tailwind-antd-react-kit

> UI Components and helpers for frontend development using Tailwind + Ant Design and React.js

[![NPM](https://img.shields.io/npm/v/tailwind-antd-react-kit.svg)](https://www.npmjs.com/package/tailwind-antd-react-kit) [![JavaScript Style Guide](https://img.shields.io/badge/code_style-standard-brightgreen.svg)](https://standardjs.com)

## Install

```bash
npm install --save tailwind-antd-react-kit
```

## Usage

```tsx
import React, { Component } from "react";

import { MyComponent } from ;

class Example extends Component {
  render() {
    return <MyComponent />;
  }
}
```

## Разработка проекта

Для разработки и сборки демо-приложения используется Vite. Тесты запускаются через Vitest, а документация компонентов — через Storybook 10. Установите зависимости командой `npm install`, затем используйте:

```bash
npm run dev             # запустить демо-приложение
npm test                # запустить тесты
npm run build           # собрать демо-приложение
npm run compile         # собрать библиотеку компонентов в dist
npm run storybook       # открыть Storybook
npm run build-storybook # собрать Storybook
```

Для опубликованных компонентов React и UI-библиотеки объявлены как `peerDependencies`: приложение, подключающее пакет, должно установить эти зависимости. Компоненты маршрутизации пока рассчитаны на React Router 5 — они используют `Route`, `Redirect` и `render`; переход на Router 7 потребует отдельного изменения API компонентов.

## Showcase

Import the component

```typescript
import { HeroCardImageRight } from 'tailwind-antd-react-kit';
```

[![tark-hero.png](https://i.postimg.cc/tT6nZ79H/tark-hero.png)](https://postimg.cc/G8cm6LBM)

[![tark-hero-dark-inclined.png](https://i.postimg.cc/Bbc8py8Y/tark-hero-dark-inclined.png)](https://postimg.cc/QKCxxfJ1)

[![tark-hero-default-inclined.png](https://i.postimg.cc/h497KJCL/tark-hero-default-inclined.png)](https://postimg.cc/CdxKNKp5)

## Docs

[Documentation available here](https://lambou.github.io/tailwind-antd-react-kit)

## License

MIT © [lambou](https://github.com/lambou)

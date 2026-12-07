# Fox UI Kit

<p align="center">
  <a href="https://boosty.to/fox_ui_kit/donate" target="_blank">
    <img src="https://cdn.simpleicons.org/buymeacoffee" alt="Support Fox UI Kit" width="36" height="36" />
    <br />
    <b>Support Fox UI Kit<br/>on Boosty</b>
  </a>
</p>

> Компоненты React и дизайн-утилиты на базе Ant Design и Tailwind CSS.

[![Storybook](https://github.com/OxY623/fox-ui-kit/actions/workflows/storybook.yml/badge.svg)](https://github.com/OxY623/fox-ui-kit/actions/workflows/storybook.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-orange.svg)](./LICENSE)

## Разработка

```bash
git clone https://github.com/OxY623/fox-ui-kit.git
cd fox-ui-kit
npm ci
npm run storybook
```

Storybook показывает компоненты, их свойства и интерактивные варианты. Опубликованная документация: [Fox UI Kit Storybook](https://oxy623.github.io/fox-ui-kit/).

## Быстрый старт нового проекта

Создайте приложение на Vite и React + TypeScript:

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
```

Нужен Node.js `20.19+` или `22.12+`.

Установите библиотеку и её peer-зависимости. Для стартового шаблона используем Ant Design 5:

```bash
npm install fox-ui-kit antd@^5 @ant-design/icons @noreajs/common@^1.1.4 backend-gateway@^0.0.3 axios clsx react-router-dom@^7 styled-components
npm install -D tailwindcss@^3 postcss autoprefixer
```

Добавьте в `tailwind.config.cjs` сканирование классов из библиотеки:

```js
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/fox-ui-kit/dist/**/*.{js,mjs}',
  ],
  theme: {
    extend: {
      colors: { primary: { DEFAULT: '#7B61FF' } },
    },
  },
  plugins: [],
};
```

Создайте `postcss.config.cjs`, чтобы Tailwind обрабатывался при сборке:

```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

В `src/index.css` подключите Tailwind:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

В `src/main.tsx` импортируйте reset Ant Design и свой CSS:

```tsx
import 'antd/dist/reset.css';
import './index.css';
```

Теперь запускайте проект и используйте компоненты:

```bash
npm run dev
```

```tsx
import { CButton } from 'fox-ui-kit';

function Example() {
  return <CButton type="primary">Сохранить</CButton>;
}
```

Полностью настроенный шаблон проекта с теми же шагами находится в [`templates/vite-react-ts`](./templates/vite-react-ts/README.md).

## Учебник: Tailwind, Ant Design и обёртки

### Как устроен интерфейс

В проекте есть три разных слоя:

1. **Tailwind CSS** — короткие CSS-классы для отступов, цветов, размеров и раскладки.
2. **Ant Design (AntD)** — готовые React-компоненты с поведением: кнопки, поля ввода, таблицы и другие элементы.
3. **Обёртки проекта** — собственные компоненты вроде `CButton` и `Flex`, которые добавляют общие настройки или упрощают стандартные компоненты.

Их можно использовать вместе, но это не одно и то же. Tailwind отвечает за стили, AntD предоставляет готовые элементы интерфейса, а обёртки адаптируют их под соглашения проекта.

### Tailwind с нуля

Tailwind — это подход «сначала классы-утилиты»: вместо отдельного CSS-правила для каждого элемента вы собираете оформление из небольших классов прямо в `className`.

```tsx
<div className="flex items-center gap-3 rounded-lg bg-primary p-4 text-white">Пример блока</div>
```

Например, `flex` включает flex-раскладку, `items-center` выравнивает содержимое по центру, `gap-3` задаёт промежуток, `p-4` — внутренний отступ, а `bg-primary` задаёт фон. В [tailwind.config.js](./tailwind.config.js) цвет `primary` настроен на `#7B61FF`.

На этапе сборки Tailwind находит используемые классы в файлах, перечисленных в `content` в [tailwind.config.js](./tailwind.config.js), и генерирует для них CSS. Поэтому пишите полные имена классов в исходниках. Не собирайте их динамически по кусочкам:

```tsx
// Плохо: Tailwind может не найти полный класс при сканировании.
const className = `bg-${color}-500`;

// Хорошо: каждый вариант явно записан в исходнике.
const colorClasses = {
  blue: 'bg-blue-500',
  red: 'bg-red-500',
};
```

Адаптивные и интерактивные варианты задаются префиксами, например `md:flex-row` применяет раскладку начиная с среднего размера экрана, а `hover:bg-blue-700` меняет фон при наведении.

Настройка проходит через две точки:

- [postcss.config.js](./postcss.config.js) запускает Tailwind и Autoprefixer во время обработки CSS.
- [src/index.css](./src/index.css) подключает глобальные CSS-слои Tailwind. Этот файл импортируется в [src/index.tsx](./src/index.tsx), поэтому стили доступны всему приложению.

В текущем демо часть экранов, включая дашборд, оформлена обычным CSS в `App.css`; Tailwind-классы используются в компонентах и примерах Storybook. Это нормальный вариант: Tailwind не требует переписывать весь CSS.

### Ant Design с нуля

AntD — библиотека React-компонентов. Вы импортируете готовый компонент и задаёте его свойства:

```tsx
import { Button, ConfigProvider, Input } from 'antd';

function FormExample() {
  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#6658e8', borderRadius: 10 } }}>
      <Input placeholder="Название проекта" />
      <Button type="primary">Создать</Button>
    </ConfigProvider>
  );
}
```

`Button` и `Input` отвечают не только за внешний вид, но и за поведение, доступность и обработку состояний. `ConfigProvider` передаёт настройки темы вложенным компонентам AntD. В демо-приложении он также переключает алгоритм светлой и тёмной темы в [src/App.tsx](./src/App.tsx). Сброс стилей AntD подключён в [src/index.css](./src/index.css).

### Зачем нужны обёртки

Обёртка — это React-компонент, который использует другой компонент внутри и задаёт ему повторно используемые правила. Например, [CButton](./src/components/button/CButton/index.tsx) оборачивает кнопку AntD:

```tsx
import { CButton } from 'fox-ui-kit';

<CButton type="primary" onClick={() => console.log('Сохранено')}>
  Сохранить
</CButton>;
```

`CButton` сохраняет свойства AntD-кнопки (`type`, `onClick` и другие), передаёт `ref` и добавляет базовые Tailwind-классы. Так можно менять общие правила в одном месте, не теряя возможности использовать API исходной кнопки. Аналогично [CCard](./src/components/card/CCard/index.tsx) оборачивает карточку AntD и задаёт значения по умолчанию для заголовка и отступов.

Не все обёртки проекта основаны на AntD. Например, [Flex](./src/components/disposition/Flex/index.tsx) — собственный компонент раскладки: свойства `direction`, `items`, `justify` и `gap` превращаются в CSS-стили, а в `className` при желании можно добавить Tailwind-классы.

### Общие значения через DesignProvider

[DesignProvider](./src/components/providers/DesignProvider.tsx) передаёт начальные настройки дочерним компонентам через React Context. Благодаря этому не нужно передавать одни и те же свойства через каждый уровень дерева:

```tsx
import DesignProvider from 'fox-ui-kit/providers/DesignProvider';
import { Flex } from 'fox-ui-kit';

<DesignProvider initial={{ flexProps: { gap: '1rem', items: 'center' } }}>
  <Flex>
    <span>Эти элементы используют общие настройки Flex</span>
    <span>Локальные свойства Flex могут их переопределить</span>
  </Flex>
</DesignProvider>;
```

Коротко: используйте **AntD** для готового интерактивного элемента, **Tailwind** для локального оформления, а **обёртку** — когда проекту нужны общие настройки или удобный API поверх базового компонента.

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

Для опубликованных компонентов React, Ant Design и React Router объявлены как `peerDependencies`: приложение, подключающее пакет, должно установить эти зависимости. `PrivateRoute` и `GuestRoute` совместимы с React Router 7 и используются как layout routes внутри `Routes`:

```tsx
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { GuestRoute, PrivateRoute } from 'fox-ui-kit';

<BrowserRouter>
  <Routes>
    <Route element={<PrivateRoute authenticated={isAuthenticated} />}>
      <Route path="/dashboard" element={<Dashboard />} />
    </Route>
    <Route element={<GuestRoute authenticated={isAuthenticated} />}>
      <Route path="/login" element={<Login />} />
    </Route>
  </Routes>
</BrowserRouter>;
```

Для маршрутов без вложенных `Route` guard-компоненты также принимают `children`. Свойство `redirectUrl` задаёт путь перенаправления; по умолчанию закрытый маршрут ведёт на `/login`, а гостевой — на `/`.

## Документация и публикация

Истории компонентов доступны в [Storybook](https://oxy623.github.io/fox-ui-kit/). GitHub Actions тестирует проект, собирает Storybook и публикует его в GitHub Pages при каждом push в `main`.

Для первой публикации откройте [Settings → Pages](https://github.com/OxY623/fox-ui-kit/settings/pages) и выберите **GitHub Actions** в качестве источника публикации.

## License

This project is distributed under the MIT License. See [LICENSE](./LICENSE) for the license text and [NOTICE](./NOTICE) for the project's origin and attribution.

## 💖 Поддержка проекта

Если **Fox UI Kit** экономит вам время и помогает в разработке, вы можете поддержать развитие библиотеки и выход новых компонентов:

👉 **[Поддержать автора на Boosty](https://boosty.to/fox_ui_kit/donate)**

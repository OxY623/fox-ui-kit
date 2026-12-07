# Fox UI Kit — Vite + React starter

Готовый минимальный проект на Vite, React, TypeScript, Tailwind CSS 4 и Ant Design 6 с установленной библиотекой Fox UI Kit.

## Запуск

Скопируйте содержимое этой папки в новый каталог, затем выполните:

```bash
npm ci
npm run dev
```

Для production-сборки и проверки типов:

```bash
npm run build
```

## Структура

- `src/App.tsx` — пример использования `CButton` из `fox-ui-kit`.
- `src/main.tsx` — точка входа; здесь подключаются reset Ant Design и Tailwind CSS.
- `src/index.css` — подключает Tailwind 4, задаёт тему и добавляет файлы библиотеки в сканирование классов.

В проекте зафиксированы совместимые major-версии Ant Design 6 и Tailwind CSS 4. Tailwind подключён через официальный Vite-плагин.

Tailwind 4 требует современный браузер: Chrome 111+, Firefox 128+ или Safari 16.4+.

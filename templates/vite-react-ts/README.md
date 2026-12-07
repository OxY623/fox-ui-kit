# Fox UI Kit — Vite + React starter

Готовый минимальный проект на Vite, React, TypeScript, Tailwind CSS и Ant Design с установленной библиотекой Fox UI Kit.

## Запуск

Скопируйте содержимое этой папки в новый каталог, затем выполните:

```bash
npm install
npm run dev
```

Для production-сборки и проверки типов:

```bash
npm run build
```

## Структура

- `src/App.tsx` — пример использования `CButton` из `fox-ui-kit`.
- `src/main.tsx` — точка входа; здесь подключаются reset Ant Design и Tailwind CSS.
- `tailwind.config.cjs` — сканирует приложение и собранные файлы библиотеки, чтобы Tailwind включил используемые utility-классы.
- `postcss.config.cjs` — запускает Tailwind и Autoprefixer.

В проекте зафиксированы совместимые major-версии Ant Design 5 и Tailwind CSS 3. Если меняете их major-версию, проверьте совместимость стилей и компонентов.

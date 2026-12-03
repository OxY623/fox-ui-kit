const { foxColors } = require('./src/components/theme/colors');

module.exports = {
  // Tailwind ищет в этих файлах имена классов, которые нужно включить в итоговый CSS.
  content: ['./src/**/*.{js,jsx,ts,tsx}', './index.html'],
  theme: {
    extend: {
      // extend добавляет проектные цвета, не заменяя стандартную палитру Tailwind.
      colors: {
        ...foxColors,
      },
    },
  },
  variants: {},
  plugins: [],
};

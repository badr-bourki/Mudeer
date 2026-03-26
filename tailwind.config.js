import { COLORS, TYPOGRAPHY, BORDER_RADIUS } from './src/constants/theme.js';

export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: COLORS,
      fontFamily: TYPOGRAPHY,
      borderRadius: BORDER_RADIUS,
    },
  },
  plugins: [],
};

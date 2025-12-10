import { Platform } from 'react-native';

// Shared color palette for both themes
const lightAccent = '#0b84b7';
const darkAccent = '#f7f9fb';

export const Swatch = {
  light: {
    text: '#0f172a',
    background: '#ffffff',
    tint: lightAccent,
    icon: '#6b7280',
    tabIconDefault: '#94a3b8',
    tabIconSelected: lightAccent,
  },
  dark: {
    text: '#e5e7eb',
    background: '#0f172a',
    tint: darkAccent,
    icon: '#cbd5e1',
    tabIconDefault: '#94a3b8',
    tabIconSelected: darkAccent,
  },
};

export const FontStacks = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

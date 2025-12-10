import { Swatch } from '@/constants/design-tokens';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: keyof typeof Swatch.light & keyof typeof Swatch.dark
) {
  const scheme = useColorScheme() ?? 'light';
  const override = props[scheme];

  if (override) {
    return override;
  }

  return Swatch[scheme][colorName];
}

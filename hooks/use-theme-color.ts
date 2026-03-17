import { Colors } from '@/constants/theme';

export function useThemeColor(
  _props?: { light?: string; dark?: string },
  colorName?: keyof typeof Colors
) {
  if (colorName && colorName in Colors) {
    return Colors[colorName as keyof typeof Colors];
  }
  return Colors.background;
}

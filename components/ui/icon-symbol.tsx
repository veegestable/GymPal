// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight, SymbolViewProps } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<SymbolViewProps['name'], ComponentProps<typeof MaterialIcons>['name']>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * Add your SF Symbols to Material Icons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  'restaurant': 'restaurant',
  'fitness-center': 'fitness-center',
  'map': 'map',
  'person': 'person',
  'add': 'add',
  'notifications': 'notifications',
  'camera-alt': 'camera-alt',
  'mic': 'mic',
  'water-drop': 'water-drop',
  'qr-code-scanner': 'qr-code-scanner',
  'local-fire-department': 'local-fire-department',
  'schedule': 'schedule',
  'check': 'check',
  'close': 'close',
  'delete': 'delete',
  'search': 'search',
  'expand-more': 'expand-more',
  'expand-less': 'expand-less',
  'more-vert': 'more-vert',
  'arrow-back': 'arrow-back',
  'bolt': 'bolt',
  'location-on': 'location-on',
  'chat-bubble': 'chat-bubble',
  'edit': 'edit',
  'settings': 'settings',
  'lock': 'lock',
  'logout': 'logout',
  'keyboard-arrow-right': 'keyboard-arrow-right',
} as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}

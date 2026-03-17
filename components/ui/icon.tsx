import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { type StyleProp, type TextStyle } from 'react-native';

type MaterialIconName = React.ComponentProps<typeof MaterialIcons>['name'];
type CommunityIconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

export function Icon({
  name,
  size = 24,
  color = '#fff',
  style,
  community,
}: {
  name: MaterialIconName | CommunityIconName;
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
  community?: boolean;
}) {
  if (community) {
    return <MaterialCommunityIcons name={name as CommunityIconName} size={size} color={color} style={style} />;
  }
  return <MaterialIcons name={name as MaterialIconName} size={size} color={color} style={style} />;
}

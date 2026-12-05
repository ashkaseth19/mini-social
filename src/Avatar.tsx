import { Text, View } from 'react-native';
import { styles } from './styles';

const palette = ['#4338ca', '#0f766e', '#9a3412', '#9d174d', '#334155'];

export default function Avatar({ name, size = 40 }: { name: string; size?: number }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: palette[name.charCodeAt(0) % palette.length],
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={[styles.buttonText, { fontSize: size * 0.4 }]}>{name.charAt(0).toUpperCase()}</Text>
    </View>
  );
}

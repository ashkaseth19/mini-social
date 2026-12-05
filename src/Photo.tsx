import { ReactNode } from 'react';
import { Image, StyleProp, View, ViewStyle } from 'react-native';
import { styles } from './styles';

const art = [
  require('../assets/art/1.jpg'),
  require('../assets/art/2.jpg'),
  require('../assets/art/3.jpg'),
  require('../assets/art/4.jpg'),
  require('../assets/art/5.jpg'),
  require('../assets/art/6.jpg'),
];

// Shows bundled artwork first; a random online photo covers it once loaded
export default function Photo({ seed, style, children }: { seed: string; style?: StyleProp<ViewStyle>; children?: ReactNode }) {
  const index = seed.charCodeAt(seed.length - 1) % art.length;
  return (
    <View style={[styles.photo, style]}>
      <Image source={art[index]} style={styles.fill} />
      <Image source={{ uri: `https://picsum.photos/seed/${seed}/600` }} style={styles.fill} />
      {children}
    </View>
  );
}

import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput } from 'react-native';
import Photo from '../Photo';
import { styles } from '../styles';
import { colors } from '../theme';

export default function Create({ onPost }: { onPost: (text: string, place: string, seed: string) => void }) {
  const [text, setText] = useState('');
  const [place, setPlace] = useState('');
  const [seed, setSeed] = useState(() => `new${Date.now()}`);
  const ready = text.trim().length > 0;

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>New post</Text>
      <Photo seed={seed} />
      <Pressable onPress={() => setSeed(`new${Date.now()}`)}>
        <Text style={[styles.bold, styles.accent, styles.textCenter]}>Shuffle photo</Text>
      </Pressable>
      <TextInput style={styles.input} placeholder="Write a caption" placeholderTextColor={colors.muted} value={text} onChangeText={setText} />
      <TextInput style={styles.input} placeholder="Place (optional, can be made up)" placeholderTextColor={colors.muted} value={place} onChangeText={setPlace} />
      <Pressable style={[styles.button, !ready && { opacity: 0.4 }]} disabled={!ready} onPress={() => onPost(text.trim(), place.trim(), seed)}>
        <Text style={styles.buttonText}>Share</Text>
      </Pressable>
    </ScrollView>
  );
}

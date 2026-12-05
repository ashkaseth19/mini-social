import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import Photo from '../Photo';
import { styles } from '../styles';
import { colors } from '../theme';
import { Post } from '../types';

export default function Explore({ posts, onOpen }: { posts: Post[]; onOpen: (p: Post) => void }) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const found = posts.filter((p) => `${p.author} ${p.place} ${p.text}`.toLowerCase().includes(q));

  return (
    <ScrollView keyboardShouldPersistTaps="handled">
      <View style={{ padding: 12 }}>
        <TextInput
          style={styles.input}
          placeholder="Search people, places, captions"
          placeholderTextColor={colors.muted}
          value={query}
          onChangeText={setQuery}
        />
      </View>
      {found.length === 0 && <Text style={[styles.muted, styles.textCenter]}>Nothing found.</Text>}
      <View style={styles.grid}>
        {found.map((p) => (
          <Pressable key={p.id} style={styles.tile} onPress={() => onOpen(p)} accessibilityLabel={p.text}>
            <Photo seed={p.seed} style={{ borderRadius: 0 }} />
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

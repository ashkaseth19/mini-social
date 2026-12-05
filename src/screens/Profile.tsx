import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Avatar from '../Avatar';
import Photo from '../Photo';
import { styles } from '../styles';
import { Post } from '../types';

type Props = { user: string; posts: Post[]; onOpen: (p: Post) => void; onLogout: () => void };

export default function Profile({ user, posts, onOpen, onLogout }: Props) {
  const [showSaved, setShowSaved] = useState(false);
  const mine = posts.filter((p) => p.author === user);
  const saved = posts.filter((p) => p.savedBy.includes(user));
  const shown = showSaved ? saved : mine;
  const likes = mine.reduce((total, p) => total + p.likes + p.likedBy.length, 0);
  const stats: [string, number][] = [['Posts', mine.length], ['Likes', likes], ['Saved', saved.length]];

  return (
    <ScrollView>
      <View style={{ alignItems: 'center', padding: 16, gap: 10 }}>
        <View style={styles.ring}>
          <Avatar name={user} size={88} />
        </View>
        <Text style={styles.title}>{user}</Text>
        <View style={{ flexDirection: 'row', alignSelf: 'stretch' }}>
          {stats.map(([label, value]) => (
            <View key={label} style={styles.stat}>
              <Text style={styles.title}>{value}</Text>
              <Text style={styles.muted}>{label}</Text>
            </View>
          ))}
        </View>
        <Pressable style={styles.outline} onPress={onLogout}>
          <Text style={styles.bold}>Log out</Text>
        </Pressable>
        <View style={{ flexDirection: 'row', alignSelf: 'stretch' }}>
          {[false, true].map((value) => (
            <Pressable key={String(value)} style={styles.stat} onPress={() => setShowSaved(value)}>
              <Text style={showSaved === value ? [styles.bold, styles.accent] : styles.muted}>{value ? 'Saved posts' : 'My posts'}</Text>
            </Pressable>
          ))}
        </View>
      </View>
      {shown.length === 0 && <Text style={[styles.muted, styles.textCenter]}>Nothing here yet.</Text>}
      <View style={styles.grid}>
        {shown.map((p) => (
          <Pressable key={p.id} style={styles.tile} onPress={() => onOpen(p)} accessibilityLabel={p.text}>
            <Photo seed={p.seed} style={{ borderRadius: 0 }} />
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

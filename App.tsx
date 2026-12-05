import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { loadSession, logOut } from './src/auth';
import AuthScreen from './src/AuthScreen';
import Avatar from './src/Avatar';
import Photo from './src/Photo';
import PostCard from './src/PostCard';
import Create from './src/screens/Create';
import Explore from './src/screens/Explore';
import Profile from './src/screens/Profile';
import { loadPosts, savePosts } from './src/storage';
import { styles } from './src/styles';
import { colors } from './src/theme';
import { Post } from './src/types';

const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2)}`;
const toggle = (list: string[], name: string) =>
  list.includes(name) ? list.filter((n) => n !== name) : [...list, name];

const tabs = [
  { key: 'home', icon: 'home' },
  { key: 'explore', icon: 'search' },
  { key: 'create', icon: 'add-circle' },
  { key: 'profile', icon: 'person' },
] as const;

type Tab = (typeof tabs)[number]['key'];

function Main() {
  const [user, setUser] = useState<string | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<Tab>('home');
  const [openId, setOpenId] = useState<string | null>(null);
  const [story, setStory] = useState<Post | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setUser(await loadSession());
      setPosts(await loadPosts());
    } catch {
      setError('Could not load posts.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const update = (next: Post[]) => {
    setPosts(next);
    savePosts(next).catch(() => setError('Could not save your change.'));
  };

  const change = (id: string, edit: (p: Post) => Post) => update(posts.map((p) => (p.id === id ? edit(p) : p)));

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (error && posts.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Pressable style={styles.button} onPress={load}>
          <Text style={styles.buttonText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  if (!user) return <AuthScreen onDone={setUser} />;

  const card = (post: Post) => (
    <PostCard
      key={post.id}
      post={post}
      user={user}
      onLike={() => change(post.id, (p) => ({ ...p, likedBy: toggle(p.likedBy, user) }))}
      onDelete={() => update(posts.filter((p) => p.id !== post.id))}
      onSave={() => change(post.id, (p) => ({ ...p, savedBy: toggle(p.savedBy, user) }))}
      onComment={(text) => change(post.id, (p) => ({ ...p, comments: [...p.comments, { id: newId(), author: user, text }] }))}
    />
  );

  const opened = posts.find((p) => p.id === openId);
  // one story per person
  const stories = posts.filter((p, i) => posts.findIndex((x) => x.author === p.author) === i);
  const open = (p: Post) => setOpenId(p.id);

  return (
    <View style={styles.grow}>
      <View style={styles.header}>
        <Text style={styles.logo}>
          mini<Text style={styles.accent}>social</Text>
        </Text>
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <View style={styles.grow}>
        {tab === 'home' && (
          <FlatList
            data={posts}
            keyExtractor={(p) => p.id}
            keyboardShouldPersistTaps="handled"
            ListHeaderComponent={
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.card} contentContainerStyle={{ paddingVertical: 2 }}>
                {stories.map((p) => (
                  <Pressable key={p.author} style={styles.story} onPress={() => setStory(p)}>
                    <View style={styles.ring}>
                      <Avatar name={p.author} size={56} />
                    </View>
                    <Text style={styles.muted}>{p.author}</Text>
                  </Pressable>
                ))}
              </ScrollView>
            }
            renderItem={({ item }) => card(item)}
          />
        )}
        {tab === 'explore' && <Explore posts={posts} onOpen={open} />}
        {tab === 'create' && (
          <Create
            onPost={(text, place, seed) => {
              update([{ id: newId(), author: user, text, place, seed, likes: 0, likedBy: [], savedBy: [], comments: [] }, ...posts]);
              setTab('home');
            }}
          />
        )}
        {tab === 'profile' && (
          <Profile
            user={user}
            posts={posts}
            onOpen={open}
            onLogout={() => {
              logOut()
                .then(() => {
                  setUser(null);
                  setTab('home');
                })
                .catch(() => setError('Could not log out.'));
            }}
          />
        )}
      </View>
      <View style={styles.tabs}>
        {tabs.map((t) => (
          <Pressable key={t.key} onPress={() => setTab(t.key)} accessibilityLabel={t.key}>
            <Ionicons name={tab === t.key ? t.icon : `${t.icon}-outline`} size={28} color={tab === t.key ? colors.accent : colors.muted} />
          </Pressable>
        ))}
      </View>

      <Modal visible={!!opened} animationType="slide" onRequestClose={() => setOpenId(null)}>
        <ScrollView style={styles.screen} contentContainerStyle={{ paddingVertical: 40 }}>
          <Pressable onPress={() => setOpenId(null)} style={styles.header}>
            <Text style={[styles.bold, styles.accent]}>Close</Text>
          </Pressable>
          {opened && card(opened)}
        </ScrollView>
      </Modal>

      <Modal visible={!!story} animationType="fade" onRequestClose={() => setStory(null)}>
        {story && (
          <Pressable style={[styles.screen, styles.viewer]} onPress={() => setStory(null)}>
            <View style={styles.row}>
              <Avatar name={story.author} />
              <Text style={styles.bold}>{story.author}</Text>
            </View>
            <Photo seed={story.seed} />
            <Text style={styles.title}>{story.text}</Text>
            <Text style={styles.muted}>Tap to close</Text>
          </Pressable>
        )}
      </Modal>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
        <View style={styles.screen}>
          <Main />
        </View>
        <StatusBar style="dark" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

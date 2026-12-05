import { Ionicons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import Avatar from './Avatar';
import Photo from './Photo';
import { styles } from './styles';
import { colors } from './theme';
import { Post } from './types';

type Props = {
  post: Post;
  user: string;
  onLike: () => void;
  onSave: () => void;
  onComment: (text: string) => void;
  onDelete: () => void;
};

export default function PostCard({ post, user, onLike, onSave, onComment, onDelete }: Props) {
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const lastTap = useRef(0);
  const liked = post.likedBy.includes(user);
  const saved = post.savedBy.includes(user);

  const doubleTap = () => {
    const now = Date.now();
    if (now - lastTap.current < 300 && !liked) onLike();
    lastTap.current = now;
  };

  const send = () => {
    if (!text.trim()) return;
    onComment(text.trim());
    setText('');
    setOpen(true);
  };

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Avatar name={post.author} />
        <View style={styles.grow}>
          <Text style={styles.bold}>{post.author}</Text>
          <Text style={styles.muted}>{post.place}</Text>
        </View>
        {post.author === user && (
          <Pressable onPress={onDelete} accessibilityLabel="Delete post">
            <Ionicons name="trash-outline" size={22} color={colors.muted} />
          </Pressable>
        )}
      </View>
      <Pressable onPress={doubleTap}>
        <Photo seed={post.seed} />
      </Pressable>
      <View style={styles.between}>
        <View style={styles.row}>
          <Pressable onPress={onLike} accessibilityLabel="Like">
            <Ionicons name={liked ? 'heart' : 'heart-outline'} size={28} color={liked ? colors.accent : colors.text} />
          </Pressable>
          <Pressable onPress={() => setOpen(!open)} accessibilityLabel="Comments">
            <Ionicons name="chatbubble-outline" size={25} color={colors.text} />
          </Pressable>
        </View>
        <Pressable onPress={onSave} accessibilityLabel="Save">
          <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={25} color={colors.text} />
        </Pressable>
      </View>
      <Text style={styles.bold}>{post.likes + post.likedBy.length} likes</Text>
      <Text style={styles.text}>
        <Text style={styles.bold}>{post.author} </Text>
        {post.text}
      </Text>
      {post.comments.length > 0 && (
        <Pressable onPress={() => setOpen(!open)}>
          <Text style={styles.muted}>{open ? 'Hide comments' : `View comments (${post.comments.length})`}</Text>
        </Pressable>
      )}
      {open &&
        post.comments.map((c) => (
          <Text key={c.id} style={styles.text}>
            <Text style={styles.bold}>{c.author} </Text>
            {c.text}
          </Text>
        ))}
      <View style={styles.row}>
        <TextInput
          style={[styles.input, styles.grow, { paddingVertical: 9 }]}
          placeholder="Add a comment"
          placeholderTextColor={colors.muted}
          value={text}
          onChangeText={setText}
          onSubmitEditing={send}
        />
        <Pressable onPress={send} accessibilityLabel="Send comment">
          <Ionicons name="send" size={22} color={colors.accent} />
        </Pressable>
      </View>
    </View>
  );
}

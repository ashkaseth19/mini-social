import AsyncStorage from '@react-native-async-storage/async-storage';
import { Post } from './types';

const POSTS = 'demo-posts-v4';

// Made-up default data
const sample = (n: number, author: string, place: string, text: string, likes: number): Post => ({
  id: `sample-${n}`,
  author,
  place,
  text,
  seed: `squad${n}`,
  likes,
  likedBy: [],
  savedBy: [],
  comments: [{ id: `c${n}`, author: 'riya', text: 'Love this!' }],
});

const samplePosts: Post[] = [
  sample(1, 'arjun', 'City Ground', 'Sunday football with the squad', 128),
  sample(2, 'meera', 'Hill Trail', 'Early start, worth it', 342),
  sample(3, 'kabir', 'Court 3', 'New personal best today', 87),
  sample(4, 'zoya', 'Campus', 'Hackathon night, round two', 215),
  sample(5, 'dev', 'Lake Road', 'Evening ride', 64),
  sample(6, 'riya', 'Studio', 'Trying something new', 190),
];

type ApiPost = { id: number; title: string };

// REST API: GET request to a free test API
async function fetchPosts(): Promise<Post[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=4');
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  const data: ApiPost[] = await res.json();
  return data.map((item) => ({
    id: `api-${item.id}`,
    author: `user${item.id}`,
    place: 'From REST API',
    text: item.title,
    seed: `api${item.id}`,
    likes: 0,
    likedBy: [],
    savedBy: [],
    comments: [],
  }));
}

export async function loadPosts(): Promise<Post[]> {
  const saved = await AsyncStorage.getItem(POSTS);
  if (saved) return JSON.parse(saved);

  const posts = [...samplePosts, ...(await fetchPosts())];
  await AsyncStorage.setItem(POSTS, JSON.stringify(posts));
  return posts;
}

export const savePosts = (posts: Post[]) => AsyncStorage.setItem(POSTS, JSON.stringify(posts));

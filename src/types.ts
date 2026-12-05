export type Comment = { id: string; author: string; text: string };

export type Post = {
  id: string;
  author: string;
  place: string;
  text: string;
  seed: string; // picks the photo
  likedBy: string[];
  savedBy: string[];
  likes: number; // starting likes for sample posts
  comments: Comment[];
};

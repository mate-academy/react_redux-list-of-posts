import { client } from '../utils/fetchClient';
import { Post } from '../types/Post';

export const getUserPosts = (userId: number, signal?: AbortSignal) => {
  return client.get<Post[]>(`/posts?userId=${userId}`, signal);
};

export const getPosts = () => {
  return client.get<Post[]>('/posts');
};

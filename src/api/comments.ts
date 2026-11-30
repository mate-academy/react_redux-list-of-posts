// import { client } from '../utils/axiosClient';
import { client } from '../utils/fetchClient';
import { Comment } from '../types/Comment';

export const getPostComments = (postId: number, signal?: AbortSignal) => {
  return client.get<Comment[]>(`/comments?postId=${postId}`, signal);
};

export const createComment = (data: Omit<Comment, 'id'>) => {
  return client.post<Comment>('/comments', data);
};

export const deleteComment = (commentId: number) => {
  return client.delete(`/comments/${commentId}`);
};

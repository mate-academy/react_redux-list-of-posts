/* eslint-disable no-param-reassign */
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
// eslint-disable-next-line import/no-cycle
import { RootState } from '../../app/store';
import { Post } from '../../types/Post';

import { getUserPosts } from '../../api/posts';

export interface PostsState {
  loaded: boolean;
  hasError: boolean;
  status: 'idle' | 'loading' | 'failed';
  items: Post[];
  selectedPost: Post | null;
}

const initialState: PostsState = {
  loaded: false,
  hasError: false,
  status: 'idle',
  items: [],
  selectedPost: null,
};

export const fetchUserPosts = createAsyncThunk(
  'posts/fetchUserPosts',
  async (userId: number) => {
    const value = await getUserPosts(userId);

    // The value we return becomes the `fulfilled` action payload
    return value;
  },
);

export const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setPosts: (state, action: PayloadAction<Post[]>) => {
      state.items = action.payload;
    },
    setSelectedPost: (state, action: PayloadAction<Post | null>) => {
      state.selectedPost = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchUserPosts.pending, state => {
        state.status = 'loading';
        state.loaded = false;
        state.hasError = false;
      })
      .addCase(fetchUserPosts.fulfilled, (state, action) => {
        state.status = 'idle';
        state.items = action.payload;
        state.loaded = true;
        state.hasError = false;
      })
      .addCase(fetchUserPosts.rejected, state => {
        state.status = 'failed';
        state.loaded = true;
        state.hasError = true;
      });
  },
});

export const { setPosts, setSelectedPost } = postsSlice.actions;

export const posts = (state: RootState) => state.posts.items;
export const selectedPost = (state: RootState) => state.posts.selectedPost;
export const loaded = (state: RootState) => state.posts.loaded;
export const hasError = (state: RootState) => state.posts.hasError;

export default postsSlice.reducer;

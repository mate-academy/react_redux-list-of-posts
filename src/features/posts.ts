import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getUserPosts } from '../api/posts';
import { Post } from '../types/Post';

const initialState = {
  items: [] as Post[],
  loaded: false,
  hasError: false,
};

export const loadPosts = createAsyncThunk('posts/load', (userId: number) => {
  return getUserPosts(userId);
});

export const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {},

  extraReducers: builder => {
    builder
      .addCase(loadPosts.pending, state => {
        return { ...state, loaded: false, hasError: false };
      })
      .addCase(loadPosts.fulfilled, (state, action) => {
        return { ...state, items: action.payload, loaded: true };
      })
      .addCase(loadPosts.rejected, state => {
        return { ...state, loaded: true, hasError: true };
      });
  },
});

export default postsSlice.reducer;

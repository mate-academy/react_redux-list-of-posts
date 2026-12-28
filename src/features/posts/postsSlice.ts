import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Post } from '../../types/Post';
import { getUserPosts } from '../../api/posts';

export const init = createAsyncThunk('posts/init', (userId: number) =>
  getUserPosts(userId),
);

export interface PostsState {
  loaded: boolean;
  hasError: boolean;
  items: Post[];
}

const initialState: PostsState = {
  loaded: false,
  hasError: false,
  items: [],
};

/* eslint-disable no-param-reassign */
const postsSlice = createSlice({
  name: 'posts',
  initialState,

  reducers: {
    clearPosts: state => {
      state.items = [];
      state.loaded = false;
      state.hasError = false;
    },
  },

  extraReducers: builder => {
    builder
      .addCase(init.pending, state => {
        state.loaded = false;
        state.hasError = false;
        state.items = [];
      })
      .addCase(init.fulfilled, (state, action) => {
        state.loaded = true;
        state.items = action.payload;
      })
      .addCase(init.rejected, state => {
        state.loaded = true;
        state.hasError = true;
      });
  },
});
/* eslint-enable no-param-reassign */

export const { clearPosts } = postsSlice.actions;

export default postsSlice.reducer;

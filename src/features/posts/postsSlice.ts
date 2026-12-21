import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getUserPosts } from '../../api/posts';
import { Post } from '../../types/Post';

type PostsState = {
  items: Post[];
  loaded: boolean;
  hasError: boolean;
};

const initialState: PostsState = {
  items: [],
  loaded: false,
  hasError: false,
};

export const loadUserPosts = createAsyncThunk(
  'posts/loadUserPosts',
  getUserPosts,
);

const postsSlice = createSlice({
  name: 'posts',
  initialState,

  reducers: {
    clearPosts: () => initialState,
  },

  extraReducers: builder => {
    builder
      .addCase(loadUserPosts.pending, state => ({
        ...state,
        loaded: false,
        hasError: false,
      }))
      .addCase(loadUserPosts.fulfilled, (_state, action) => ({
        items: action.payload,
        loaded: true,
        hasError: false,
      }))
      .addCase(loadUserPosts.rejected, () => ({
        items: [],
        loaded: true,
        hasError: true,
      }));
  },
});

export const { clearPosts } = postsSlice.actions;
export default postsSlice.reducer;

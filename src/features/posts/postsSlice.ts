import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { Post } from '../../types/Post';
import { getUserPosts } from '../../api/posts';
import { RootState } from '../../app/store';

export interface PostsState {
  items: Post[];
  hasError: boolean;
  loaded: boolean;
}

const initialState: PostsState = {
  items: [],
  hasError: false,
  loaded: false,
};

export const loadPosts = createAsyncThunk('posts/fetch', (userId: number) =>
  getUserPosts(userId),
);

export const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    clearPosts: state => ({
      ...state,
      items: [],
    }),
  },
  extraReducers: builder => {
    builder.addCase(loadPosts.pending, state => ({
      ...state,
      hasError: false,
      loaded: false,
    }));
    builder.addCase(loadPosts.fulfilled, (state, action) => ({
      ...state,
      loaded: true,
      items: action.payload,
    }));
    builder.addCase(loadPosts.rejected, state => ({
      ...state,
      hasError: true,
      loaded: true,
    }));
  },
});

export const selectPosts = (state: RootState) => state.posts;

export const { clearPosts } = postsSlice.actions;

export default postsSlice.reducer;

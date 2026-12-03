import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Post } from '../types/Post';
import { getUserPosts, getPosts } from '../services/posts';

export interface PostsState {
  items: Post[];
  loaded: boolean;
  hasError: boolean;
}

const initialState: PostsState = {
  items: [],
  loaded: false,
  hasError: false,
};

export const fetchUserPosts = createAsyncThunk(
  'posts/fetchByUser',
  (userId: number) => getUserPosts(userId),
);

export const fetchAllPosts = createAsyncThunk('posts/fetchAll', () =>
  getPosts(),
);

export const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    clearPosts: () => initialState,
    setPosts: (state, action: PayloadAction<Post[]>) => ({
      ...state,
      items: action.payload,
      loaded: true,
      hasError: false,
    }),
  },
  extraReducers: builder => {
    builder
      .addCase(fetchUserPosts.pending, state => ({
        ...state,
        loaded: false,
        hasError: false,
      }))
      .addCase(fetchUserPosts.fulfilled, (state, action) => ({
        ...state,
        items: action.payload,
        loaded: true,
        hasError: false,
      }))
      .addCase(fetchUserPosts.rejected, state => ({
        ...state,
        loaded: true,
        hasError: true,
      }))
      .addCase(fetchAllPosts.pending, state => ({
        ...state,
        loaded: false,
        hasError: false,
      }))
      .addCase(fetchAllPosts.fulfilled, (state, action) => ({
        ...state,
        items: action.payload,
        loaded: true,
        hasError: false,
      }))
      .addCase(fetchAllPosts.rejected, state => ({
        ...state,
        loaded: true,
        hasError: true,
      }));
  },
});

export const { clearPosts, setPosts } = postsSlice.actions;
export default postsSlice.reducer;

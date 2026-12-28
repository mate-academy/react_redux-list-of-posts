import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Post } from '../../types/Post';
import { getUserPosts } from '../../api/posts';

export const init = createAsyncThunk('posts/init', (userId: number) =>
  getUserPosts(userId),
);

const initialState = {
  loaded: false,
  hasError: false,
  items: [] as Post[],
  selectedPost: null as Post | null,
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,

  reducers: {
    setSelectedPost: (state, action: PayloadAction<Post | null>) => ({
      ...state,
      selectedPost: action.payload,
    }),

    clearPosts: state => ({
      ...state,
      items: [],
      loaded: false,
      hasError: false,
    }),
  },

  extraReducers: builder => {
    builder
      .addCase(init.pending, state => ({
        ...state,
        loaded: false,
        hasError: false,
        items: [],
      }))
      .addCase(init.fulfilled, (state, action) => ({
        ...state,
        loaded: true,
        items: action.payload,
      }))
      .addCase(init.rejected, state => ({
        ...state,
        loaded: true,
        hasError: true,
      }));
  },
});

export const { setSelectedPost, clearPosts } = postsSlice.actions;
export default postsSlice.reducer;

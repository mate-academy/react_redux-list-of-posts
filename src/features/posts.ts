import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Post } from '../types/Post';

type PostsState = {
  loaded: boolean;
  hasError: boolean;
  items: Post[];
};

const initialState: PostsState = {
  loaded: false,
  hasError: false,
  items: [],
};

export const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    postsLoading: state => ({
      ...state,
      loaded: false,
      hasError: false,
    }),
    postsLoaded: (_state, action: PayloadAction<Post[]>) => ({
      loaded: true,
      hasError: false,
      items: action.payload,
    }),
    postsError: state => ({
      ...state,
      loaded: true,
      hasError: true,
    }),
    postsCleared: () => ({
      loaded: false,
      hasError: false,
      items: [],
    }),
  },
});

export const { postsLoading, postsLoaded, postsError, postsCleared } =
  postsSlice.actions;

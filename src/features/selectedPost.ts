import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { Post } from '../types/Post';

export const selectedPostSlice = createSlice({
  name: 'selectedPost',
  initialState: null as Post | null,
  reducers: {
    addSelectedPost: (_, action: PayloadAction<Post>) => action.payload,
    clearSelectedPost: () => null,
  },
});

export const { addSelectedPost, clearSelectedPost } = selectedPostSlice.actions;

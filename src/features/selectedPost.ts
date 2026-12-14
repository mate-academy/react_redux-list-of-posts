import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Post } from '../types/Post';

const initialState = null as Post | null;

export const selectedPostSlice = createSlice({
  name: 'selectedPost',
  initialState,
  reducers: {
    open: (_state, action: PayloadAction<Post>) => {
      return action.payload;
    },

    close: () => {
      return null;
    },
  },
});

export default selectedPostSlice.reducer;
export const { open, close } = selectedPostSlice.actions;

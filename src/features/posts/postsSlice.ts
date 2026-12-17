import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Post } from '../../types/Post';
import { setAuthor } from '../author/authorSlice';

const initialState = {
  items: [] as Post[],
  loaded: false,
  hasError: false,
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    postsReceived(_state, action: PayloadAction<Post[]>) {
      return { items: action.payload, loaded: true, hasError: false };
    },
    postsFailed(state) {
      return { ...state, loaded: true, hasError: true };
    },
  },
  extraReducers: builder => {
    builder.addCase(setAuthor, () => initialState);
  },
});

export const { postsReceived, postsFailed } = postsSlice.actions;
export default postsSlice.reducer;

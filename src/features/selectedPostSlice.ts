import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Post } from '../types/Post';
import { setAuthor } from './authorSlice';

const selectedPostSlice = createSlice({
  name: 'selectedPost',
  initialState: (): Post | null => null,
  reducers: {
    setSelectedPost: (_, { payload }: PayloadAction<Post | null>) => payload,
  },
  extraReducers: builder => {
    builder.addCase(setAuthor, () => null);
  },
});

export const { setSelectedPost } = selectedPostSlice.actions;
export default selectedPostSlice.reducer;

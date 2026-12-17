import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Post } from '../../types/Post';
import { setAuthor } from '../author/authorSlice';

const initialState: { value: Post | null } = { value: null };

const selectedPostSlice = createSlice({
  name: 'selectedPost',
  initialState,
  reducers: {
    setSelectedPost(_state, action: PayloadAction<Post | null>) {
      return { value: action.payload };
    },
  },
  extraReducers: builder => {
    builder.addCase(setAuthor, () => initialState);
  },
});

export const { setSelectedPost } = selectedPostSlice.actions;
export default selectedPostSlice.reducer;

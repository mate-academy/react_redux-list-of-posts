import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Post } from '../../types/Post';
import { RootState } from '../../app/store';

export interface SelectedPostState {
  post: Post | null;
}

const initialState: SelectedPostState = {
  post: null,
};

export const selectedPostSlice = createSlice({
  name: 'selectedPost',
  initialState,
  reducers: {
    setSelectedPost: (state, action: PayloadAction<Post | null>) => ({
      ...state,
      post: action.payload,
    }),
  },
});

export const selectPost = (state: RootState) => state.selectedPost.post;
export const { setSelectedPost } = selectedPostSlice.actions;
export default selectedPostSlice.reducer;

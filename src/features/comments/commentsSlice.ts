import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Comment } from '../../types/Comment';
import { setAuthor } from '../author/authorSlice';
import { setSelectedPost } from '../selectedPost/selectedPostSlice';

const initialState = {
  items: [] as Comment[],
  loaded: false,
  hasError: false,
};

const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    commentsReceived(_state, action: PayloadAction<Comment[]>) {
      return { items: action.payload, loaded: true, hasError: false };
    },
    commentsFailed(state) {
      return { ...state, loaded: true, hasError: true };
    },
    commentAdded(state, action: PayloadAction<Comment>) {
      return { ...state, items: [...state.items, action.payload] };
    },
    commentRemoved(state, action: PayloadAction<number>) {
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload),
      };
    },
  },
  extraReducers: builder => {
    builder.addCase(setAuthor, () => initialState);
    builder.addCase(setSelectedPost, () => initialState);
  },
});

export const {
  commentsReceived,
  commentsFailed,
  commentAdded,
  commentRemoved,
} = commentsSlice.actions;
export default commentsSlice.reducer;

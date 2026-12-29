import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Comment } from '../types/Comment';

type CommentsState = {
  loaded: boolean;
  hasError: boolean;
  items: Comment[];
};

const initialState: CommentsState = {
  loaded: false,
  hasError: false,
  items: [],
};

export const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    commentsLoading: () => ({
      loaded: false,
      hasError: false,
      items: [],
    }),
    commentsLoaded: (_state, action: PayloadAction<Comment[]>) => ({
      loaded: true,
      hasError: false,
      items: action.payload,
    }),
    commentsError: state => ({
      ...state,
      loaded: true,
      hasError: true,
    }),
    commentAdded: (state, action: PayloadAction<Comment>) => ({
      ...state,
      items: [...state.items, action.payload],
    }),
    commentDeleted: (state, action: PayloadAction<number>) => ({
      ...state,
      items: state.items.filter(comment => comment.id !== action.payload),
    }),
  },
});

export const {
  commentsLoading,
  commentsLoaded,
  commentsError,
  commentAdded,
  commentDeleted,
} = commentsSlice.actions;

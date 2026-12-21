import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import {
  createComment,
  deleteComment,
  getPostComments,
} from '../../api/comments';

import { Comment } from '../../types/Comment';

type CommentsState = {
  items: Comment[];
  loaded: boolean;
  hasError: boolean;
};

const initialState: CommentsState = {
  items: [],
  loaded: false,
  hasError: false,
};

export const loadPostComments = createAsyncThunk(
  'comments/loadPostComments',
  getPostComments,
);

export const addComment = createAsyncThunk(
  'comments/addComment',
  createComment,
);

export const removeComment = createAsyncThunk(
  'comments/removeComment',
  async (commentId: number) => {
    await deleteComment(commentId);

    return commentId;
  },
);

const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    clearComments: () => initialState,
  },
  extraReducers: builder => {
    builder
      .addCase(loadPostComments.pending, state => ({
        ...state,
        loaded: false,
        hasError: false,
      }))
      .addCase(loadPostComments.fulfilled, (_state, action) => ({
        items: action.payload,
        loaded: true,
        hasError: false,
      }))
      .addCase(loadPostComments.rejected, () => ({
        items: [],
        loaded: true,
        hasError: true,
      }))
      .addCase(addComment.fulfilled, (state, action) => ({
        ...state,
        items: [...state.items, action.payload],
      }))
      .addCase(addComment.rejected, state => ({
        ...state,
        hasError: true,
      }))
      .addCase(removeComment.fulfilled, (state, action) => ({
        ...state,
        items: state.items.filter(comment => comment.id !== action.payload),
      }))
      .addCase(removeComment.rejected, state => ({
        ...state,
        hasError: true,
      }));
  },
});

export const { clearComments } = commentsSlice.actions;
export default commentsSlice.reducer;

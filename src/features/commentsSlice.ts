/* eslint-disable no-param-reassign */

import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { getPostComments } from '../api/comments';
import { Comment } from '../types/Comment';
import { setSelectedPost } from './selectedPostSlice';
import { setAuthor } from './authorSlice';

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

export const loadComments = createAsyncThunk(
  'comments/loadComments',
  async (postId: number) => getPostComments(postId),
);

const commentsSlice = createSlice({
  name: 'comments',
  initialState,

  reducers: {
    addComment: (state, action: PayloadAction<Comment>) => {
      state.items.push(action.payload);
    },

    removeComment: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        comment => comment.id !== action.payload,
      );
    },

    restoreComment: (
      state,
      action: PayloadAction<{ comment: Comment; index: number }>,
    ) => {
      const { comment, index } = action.payload;

      if (!state.items.some(item => item.id === comment.id)) {
        state.items.splice(index, 0, comment);
      }
    },

    setCommentsError: (state, action: PayloadAction<boolean>) => {
      state.hasError = action.payload;
    },
  },

  extraReducers: builder => {
    builder
      .addCase(setAuthor, () => initialState)
      .addCase(setSelectedPost, () => initialState)
      .addCase(loadComments.pending, state => {
        state.loaded = false;
        state.hasError = false;
        state.items = [];
      })
      .addCase(loadComments.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loaded = true;
      })
      .addCase(loadComments.rejected, (state, action) => {
        if (!action.meta.aborted) {
          state.loaded = true;
          state.hasError = true;
        }
      });
  },
});

export const { addComment, removeComment, restoreComment, setCommentsError } =
  commentsSlice.actions;

export default commentsSlice.reducer;

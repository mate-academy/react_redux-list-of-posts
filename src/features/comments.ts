/* eslint-disable no-param-reassign */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Comment } from '../types/Comment';
import { getPostComments, createComment, deleteComment } from '../api/comments';

const initialState = {
  loaded: false,
  items: [] as Comment[],
  hasError: false,
};

export const loadComments = createAsyncThunk(
  'comments/load/fetch',
  (postId: number) => getPostComments(postId),
);

export const createNewComment = createAsyncThunk(
  'comments/create/fetch',
  (data: Omit<Comment, 'id'>) => createComment(data),
);

export const deleteThisComment = createAsyncThunk(
  'comments/delete/fetch',
  (commentId: number) => deleteComment(commentId),
);

export const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {},
  extraReducers(builder) {
    // loadComments

    builder.addCase(loadComments.pending, state => {
      state.hasError = false;
      state.loaded = false;
    });

    builder.addCase(loadComments.fulfilled, (state, action) => {
      state.items = action.payload;
      state.loaded = true;
    });

    builder.addCase(loadComments.rejected, state => {
      state.hasError = true;
      state.loaded = true;
    });

    // createNewComment
    builder.addCase(createNewComment.fulfilled, (state, action) => {
      state.items.push(action.payload);
    });

    builder.addCase(createNewComment.rejected, state => {
      state.hasError = true;
    });

    // deleteThisComment
    builder.addCase(deleteThisComment.pending, (state, action) => {
      state.items = state.items.filter(c => c.id !== action.meta.arg);
    });
  },
});

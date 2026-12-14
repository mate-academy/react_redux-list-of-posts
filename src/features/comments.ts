import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { Comment } from '../types/Comment';
import * as commentsApi from '../api/comments';

const initialState = {
  items: [] as Comment[],
  loaded: false,
  hasError: false,
};

export const loadComments = createAsyncThunk(
  'comments/load',
  (postId: number) => {
    return commentsApi.getPostComments(postId);
  },
);

export const addComment = createAsyncThunk(
  'comments/add',
  (data: Omit<Comment, 'id'>) => {
    return commentsApi.createComment(data);
  },
);

export const deleteComment = createAsyncThunk(
  'comments/delete',
  (commentId: number) => {
    return commentsApi.deleteComment(commentId);
  },
);

export const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {},

  extraReducers: builder => {
    builder
      .addCase(loadComments.pending, state => {
        return { ...state, loaded: false, hasError: false };
      })
      .addCase(loadComments.fulfilled, (state, action) => {
        return { ...state, items: action.payload, loaded: true };
      })
      .addCase(loadComments.rejected, state => {
        return { ...state, loaded: true, hasError: true };
      })
      .addCase(addComment.fulfilled, (state, action) => {
        return { ...state, items: [...state.items, action.payload] };
      })
      .addCase(addComment.rejected, state => {
        return { ...state, hasError: true };
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        return {
          ...state,
          items: state.items.filter(comment => comment.id !== action.meta.arg),
        };
      })
      .addCase(deleteComment.rejected, state => {
        return {
          ...state,
          hasError: true,
        };
      });
  },
});

export default commentsSlice.reducer;

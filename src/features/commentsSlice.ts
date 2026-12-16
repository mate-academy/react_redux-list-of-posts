/* eslint-disable no-param-reassign */
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
// eslint-disable-next-line import/no-cycle
import { AppThunk } from '../app/store';
import * as commentsApi from '../api/comments';
import { Comment, CommentData } from '../types/Comment';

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

export const fetchComments = createAsyncThunk(
  'comments/fetch',
  (postId: number) => commentsApi.getPostComments(postId),
);

const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    added: (state, action: PayloadAction<Comment>) => {
      state.items.push(action.payload);
    },
    removed: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    failed: state => {
      state.hasError = true;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchComments.pending, state => {
        state.loaded = false;
        state.hasError = false;
        state.items = [];
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.loaded = true;
        state.items = action.payload;
      })
      .addCase(fetchComments.rejected, (state, action) => {
        if (action.meta.aborted) {
          return;
        }

        state.loaded = true;
        state.hasError = true;
      });
  },
});

const { added, removed, failed } = commentsSlice.actions;

export const addComment = (
  postId: number,
  data: CommentData,
): AppThunk<Promise<void>> => {
  return async (dispatch, getState) => {
    try {
      const comment = await commentsApi.createComment({ ...data, postId });

      // the user could open another post while we were waiting
      if (getState().selectedPost?.id === postId) {
        dispatch(added(comment));
      }
    } catch (error) {
      if (getState().selectedPost?.id === postId) {
        dispatch(failed());
      }
    }
  };
};

export const deleteComment = (commentId: number): AppThunk<Promise<void>> => {
  return async dispatch => {
    // optimistic removal
    dispatch(removed(commentId));
    await commentsApi.deleteComment(commentId);
  };
};

export default commentsSlice.reducer;

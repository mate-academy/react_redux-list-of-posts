import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import * as commentsApi from '../api/comments';
import type { AppThunk } from '../app/store';
import { Comment } from '../types/Comment';
import { setAuthor } from './authorSlice';
import { setSelectedPost } from './selectedPostSlice';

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

const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    commentsLoaded: (_, { payload }: PayloadAction<Comment[]>) => ({
      loaded: true,
      hasError: false,
      items: payload,
    }),
    commentsFailed: state => ({ ...state, loaded: true, hasError: true }),
    commentAdded: (state, { payload }: PayloadAction<Comment>) => ({
      ...state,
      items: [...state.items, payload],
    }),
    commentRemoved: (state, { payload }: PayloadAction<number>) => ({
      ...state,
      items: state.items.filter(comment => comment.id !== payload),
    }),
  },
  extraReducers: builder => {
    builder
      .addCase(setSelectedPost, () => initialState)
      .addCase(setAuthor, () => initialState);
  },
});

const { commentsLoaded, commentsFailed, commentAdded, commentRemoved } =
  commentsSlice.actions;

export function loadComments(
  postId: number,
  signal: AbortSignal,
): AppThunk<Promise<void>> {
  return async (dispatch, getState) => {
    const isCurrent = () =>
      !signal.aborted && getState().selectedPost?.id === postId;

    try {
      const comments = await commentsApi.getPostComments(postId, signal);

      if (isCurrent()) {
        dispatch(commentsLoaded(comments));
      }
    } catch {
      if (isCurrent()) {
        dispatch(commentsFailed());
      }
    }
  };
}

export function addComment(data: Omit<Comment, 'id'>): AppThunk<Promise<void>> {
  return async (dispatch, getState) => {
    const isCurrent = () =>
      getState().selectedPost?.id === data.postId && getState().comments.loaded;

    try {
      const comment = await commentsApi.createComment(data);

      if (
        isCurrent() &&
        !getState().comments.items.some(item => item.id === comment.id)
      ) {
        dispatch(commentAdded(comment));
      }
    } catch {
      if (isCurrent()) {
        dispatch(commentsFailed());
      }
    }
  };
}

export function deleteComment(
  postId: number,
  commentId: number,
): AppThunk<Promise<void>> {
  return async (dispatch, getState) => {
    dispatch(commentRemoved(commentId));

    try {
      await commentsApi.deleteComment(commentId);

      // A reload of the same post may have included the comment before deletion.
      const { selectedPost, comments } = getState();

      if (
        selectedPost?.id === postId &&
        comments.items.some(comment => comment.id === commentId)
      ) {
        dispatch(commentRemoved(commentId));
      }
    } catch {
      if (
        getState().selectedPost?.id === postId &&
        getState().comments.loaded
      ) {
        dispatch(commentsFailed());
      }
    }
  };
}

export default commentsSlice.reducer;

import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { Comment } from '../../types/Comment';
import {
  createComment,
  deleteComment,
  getPostComments,
} from '../../api/comments';
import { RootState } from '../../app/store';

export interface CommentsState {
  items: Comment[];
  loaded: boolean;
  hasError: boolean;
}

const initialState: CommentsState = {
  items: [],
  loaded: false,
  hasError: false,
};

export const loadComments = createAsyncThunk(
  'comments/fetch',
  (postId: number) => getPostComments(postId),
);

export const addComment = createAsyncThunk(
  'comments/add',
  (data: Omit<Comment, 'id'>) => createComment(data),
);

export const deleteCurrentComment = createAsyncThunk(
  'comments/delete',
  (commentId: number) => deleteComment(commentId),
);

export const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // #region loadComments

    builder.addCase(loadComments.pending, state => ({
      ...state,
      hasError: false,
      loaded: false,
    }));
    builder.addCase(loadComments.fulfilled, (state, action) => ({
      ...state,
      items: action.payload,
      loaded: true,
    }));
    builder.addCase(loadComments.rejected, state => ({
      ...state,
      hasError: true,
      loaded: true,
    }));

    // #endregion

    // #region addComment

    builder.addCase(addComment.fulfilled, (state, action) => {
      state.items.push(action.payload);
    });
    builder.addCase(addComment.rejected, state => ({
      ...state,
      hasError: true,
    }));

    // #endregion

    // #region deleteComment

    builder.addCase(deleteCurrentComment.pending, (state, action) => ({
      ...state,
      items: state.items.filter(item => item.id !== action.meta.arg),
    }));

    builder.addCase(deleteCurrentComment.rejected, state => ({
      ...state,
      hasError: true,
    }));

    // #endregion
  },
});

export const selectComments = (state: RootState) => state.comments;

export default commentsSlice.reducer;

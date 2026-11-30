import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { Comment } from '../types/Comment';
import {
  createComment,
  deleteComment as deleteCommentApi,
  getPostComments,
} from '../api/comments';

type CommentsState = {
  items: Comment[];
  loaded: boolean;
  hasError: string;
};

const initialState: CommentsState = {
  items: [],
  loaded: false,
  hasError: '',
};

export const loadComments = createAsyncThunk<Comment[], number>(
  'comments/fetch',
  async (postId: number): Promise<Comment[]> => {
    const response = await getPostComments(postId);

    return response;
  },
);

export const addComment = createAsyncThunk<Comment, Omit<Comment, 'id'>>(
  'comments/addComment',
  async commentData => {
    const createdComment = await createComment(commentData);

    return createdComment;
  },
);

export const deleteComment = createAsyncThunk<number, number>(
  'comments/deleteComment',
  async commentId => {
    await deleteCommentApi(commentId);

    return commentId;
  },
);

const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(loadComments.pending, state => {
        state.loaded = false;
        state.hasError = '';
        state.items = [];
      })
      .addCase(loadComments.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loaded = true;
        state.hasError = '';
      })
      .addCase(loadComments.rejected, state => {
        state.loaded = true;
        state.hasError = 'Something were wrong!';
      })
      .addCase(addComment.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        state.items = state.items.filter(
          comment => comment.id !== action.payload,
        );
      });
  },
});

export default commentsSlice.reducer;

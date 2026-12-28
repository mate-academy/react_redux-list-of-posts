import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Comment } from '../../types/Comment';
import { getPostComments } from '../../api/comments';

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

export const fetchComments = createAsyncThunk<Comment[], number>(
  'comments/fetch',
  postId => {
    return getPostComments(postId);
  },
);

const commentsSlice = createSlice({
  name: 'сomments',
  initialState,
  reducers: {
    addComment: (state, action: PayloadAction<Comment>) => {
      // eslint-disable-next-line no-param-reassign
      state.items.push(action.payload);
    },
    deleteActionComment: (state, action: PayloadAction<number>) => {
      // eslint-disable-next-line no-param-reassign
      state.items = state.items.filter(
        comment => comment.id !== action.payload,
      );
    },
    clearComments: () => initialState,
    setCommentsError: (state, action: PayloadAction<boolean>) => {
      // eslint-disable-next-line no-param-reassign
      state.hasError = action.payload;
    },
  },
  extraReducers: builder => {
    builder.addCase(fetchComments.pending, state => {
      // eslint-disable-next-line no-param-reassign
      state.loaded = false;
      // eslint-disable-next-line no-param-reassign
      state.hasError = false;
    });

    builder.addCase(fetchComments.fulfilled, (state, action) => {
      // eslint-disable-next-line no-param-reassign
      state.loaded = true;
      // eslint-disable-next-line no-param-reassign
      state.items = action.payload;
    });

    builder.addCase(fetchComments.rejected, state => {
      // eslint-disable-next-line no-param-reassign
      state.loaded = true;
      // eslint-disable-next-line no-param-reassign
      state.hasError = true;
    });
  },
});

export default commentsSlice.reducer;
export const {
  addComment,
  deleteActionComment,
  clearComments,
  setCommentsError,
} = commentsSlice.actions;

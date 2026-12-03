import { configureStore, ThunkAction, Action } from '@reduxjs/toolkit';
import usersReducer from '../api/users';
import authorReducer from '../api/author';
import postsReducer from '../api/posts';
import selectedPostReducer from '../api/selectedPost';
import commentsReducer from '../api/comments';

export const store = configureStore({
  reducer: {
    users: usersReducer,
    author: authorReducer,
    posts: postsReducer,
    selectedPost: selectedPostReducer,
    comments: commentsReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

/* eslint-disable @typescript-eslint/indent */
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
/* eslint-enable @typescript-eslint/indent */

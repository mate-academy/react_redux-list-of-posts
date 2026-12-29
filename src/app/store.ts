import { combineSlices, configureStore } from '@reduxjs/toolkit';
import { authorSlice } from '../features/author';
import { selectedPostSlice } from '../features/selectedPost';
import { usersSlice } from '../features/users';
import { postsSlice } from '../features/posts';
import { commentsSlice } from '../features/comments';

const rootReducer = combineSlices(
  authorSlice,
  selectedPostSlice,
  usersSlice,
  postsSlice,
  commentsSlice,
);

export const store = configureStore({ reducer: rootReducer });

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

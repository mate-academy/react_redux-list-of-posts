import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { getUserPosts } from '../api/posts';
import type { AppThunk } from '../app/store';
import { Post } from '../types/Post';
import { setAuthor } from './authorSlice';

type PostsState = {
  loaded: boolean;
  hasError: boolean;
  items: Post[];
};

const initialState: PostsState = {
  loaded: false,
  hasError: false,
  items: [],
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    postsLoaded: (_, { payload }: PayloadAction<Post[]>) => ({
      loaded: true,
      hasError: false,
      items: payload,
    }),
    postsFailed: () => ({ ...initialState, loaded: true, hasError: true }),
  },
  extraReducers: builder => {
    builder.addCase(setAuthor, () => initialState);
  },
});

const { postsLoaded, postsFailed } = postsSlice.actions;

export function loadPosts(
  authorId: number,
  signal: AbortSignal,
): AppThunk<Promise<void>> {
  return async (dispatch, getState) => {
    const isCurrent = () =>
      !signal.aborted && getState().author?.id === authorId;

    try {
      const posts = await getUserPosts(authorId, signal);

      if (isCurrent()) {
        dispatch(postsLoaded(posts));
      }
    } catch {
      if (isCurrent()) {
        dispatch(postsFailed());
      }
    }
  };
}

export default postsSlice.reducer;

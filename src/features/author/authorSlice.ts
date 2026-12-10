import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../../types/User';
import { RootState } from '../../app/store';

export interface AuthorState {
  author: User | null;
}

const initialState: AuthorState = {
  author: null,
};

export const authorSlice = createSlice({
  name: 'author',
  initialState,
  reducers: {
    set: (state, action: PayloadAction<User | null>) => ({
      ...state,
      author: action.payload,
    }),
  },
});

export const selectAuthor = (state: RootState) => state.author.author;

export const { set } = authorSlice.actions;
export default authorSlice.reducer;

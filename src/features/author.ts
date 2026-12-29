import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { User } from '../types/User';

export const authorSlice = createSlice({
  name: 'author',
  initialState: null as User | null,
  reducers: {
    addAuthor: (_, action: PayloadAction<User>) => action.payload,
    clearAuthor: () => null,
  },
});

export const { addAuthor, clearAuthor } = authorSlice.actions;

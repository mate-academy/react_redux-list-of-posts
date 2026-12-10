import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../types/User';

export const authorSlice = createSlice({
  name: 'author',
  initialState: null as User | null,
  reducers: {
    set: (_, action: PayloadAction<User>) => action.payload,
  },
});

export const { actions } = authorSlice;
export default authorSlice.reducer;

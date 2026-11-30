import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../types/User';

const authorSlice = createSlice({
  name: 'author',
  initialState: (): User | null => null,
  reducers: {
    setAuthor: (_, { payload }: PayloadAction<User | null>) => payload,
  },
});

export const { setAuthor } = authorSlice.actions;
export default authorSlice.reducer;

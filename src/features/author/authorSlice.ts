import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../../types/User';

const initialState: { value: User | null } = { value: null };

const authorSlice = createSlice({
  name: 'author',
  initialState,
  reducers: {
    setAuthor(_state, action: PayloadAction<User | null>) {
      return { value: action.payload };
    },
  },
});

export const { setAuthor } = authorSlice.actions;
export default authorSlice.reducer;

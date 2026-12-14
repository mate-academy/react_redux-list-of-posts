import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../types/User';

const initialState = [] as User[];

export const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    save: (_state, action: PayloadAction<User[]>) => {
      return action.payload;
    },
  },
});

export default usersSlice.reducer;
export const { save } = usersSlice.actions;

import { User } from '../../types/User';

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UserState {
  users: User[];
}

const initialState: UserState = {
  users: [],
};

export const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers: (_state, action: PayloadAction<User[]>) => {
      return { users: action.payload };
    },

    resetUsers: () => initialState,
  },
});

export const { setUsers, resetUsers } = userSlice.actions;

export default userSlice.reducer;

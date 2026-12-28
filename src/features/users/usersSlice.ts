import { User } from '../../types/User';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { getUsers } from '../../api/users';

export const init = createAsyncThunk('users/init', getUsers);

const initialState: User[] = [];

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction<User[]>) => {
      return action.payload;
    },
  },
  extraReducers: builder => {
    builder.addCase(init.fulfilled, (state, action) => {
      return action.payload;
    });
  },
});

export const { setUsers } = usersSlice.actions;

export default usersSlice.reducer;

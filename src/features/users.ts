import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { User } from '../types/User';
import { getUsers } from '../api/users';

export const loadUsers = createAsyncThunk('users/fetch', async () => {
  const usersList = getUsers();

  return usersList;
});

export const usersSlice = createSlice({
  name: 'users',
  initialState: [] as User[],
  reducers: {},
  extraReducers(builder) {
    builder.addCase(loadUsers.fulfilled, (_, action) => action.payload);
  },
});

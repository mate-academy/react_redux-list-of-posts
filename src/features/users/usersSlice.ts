import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { User } from '../../types/User';
import { getUsers } from '../../api/users';

type UsersState = {
  users: User[];
};

const initialState: UsersState = {
  users: [],
};

export const fetchUsers = createAsyncThunk<User[], void>(
  'users/fetch',
  getUsers,
);

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(fetchUsers.pending, () => {});

    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      // eslint-disable-next-line no-param-reassign
      state.users = action.payload;
    });

    builder.addCase(fetchUsers.rejected, () => {});
  },
});

export default usersSlice.reducer;
export const {} = usersSlice.actions;

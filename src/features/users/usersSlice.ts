import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { User } from '../../types/User';
import { getUsers } from '../../api/users';
import { RootState } from '../../app/store';

export interface UsersState {
  items: User[];
  loaded: boolean;
  hasError: boolean;
}

const initialState: UsersState = {
  items: [],
  loaded: false,
  hasError: false,
};

export const loadUsers = createAsyncThunk('users/fetch', () => getUsers());

export const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(loadUsers.fulfilled, (state, action) => ({
      ...state,
      loaded: true,
      items: action.payload,
    }));
    builder.addCase(loadUsers.rejected, state => ({
      ...state,
      loaded: true,
      hasError: true,
    }));
    builder.addCase(loadUsers.pending, state => ({
      ...state,
      hasError: false,
      loaded: false,
    }));
  },
});

export const selectUsers = (state: RootState) => state.users;

export default usersSlice.reducer;

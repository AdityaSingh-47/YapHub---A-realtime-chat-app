
import { createSlice } from "@reduxjs/toolkit";
import {
  loginUserThunk,
  getProfileThunk,
  getOtherUsersThunk,
} from "./user.thunk";

const initialState = {
  isAuthenticated: false,
  screenLoading: false,
  user: null,
  otherUsers: [],
  error: null,
};

export const userSlice = createSlice({
  name: "user",
  initialState,

  reducers: {
    logoutUser: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.otherUsers = [];
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(loginUserThunk.pending, (state) => {
        state.screenLoading = true;
        state.error = null;
      })
      .addCase(loginUserThunk.fulfilled, (state, action) => {
        state.screenLoading = false;
        state.isAuthenticated = true;
        state.user =
          action.payload?.responseData ??
          action.payload?.user ??
          action.payload;
      })
      .addCase(loginUserThunk.rejected, (state, action) => {
        state.screenLoading = false;
        state.error = action.payload || "Login failed";
      })

      .addCase(getProfileThunk.fulfilled, (state, action) => {
        state.user =
          action.payload?.responseData ??
          action.payload?.user ??
          action.payload;
        state.isAuthenticated = true;
      })
      .addCase(getProfileThunk.rejected, (state) => {
        state.user = null;
        state.isAuthenticated = false;
      })

      .addCase(getOtherUsersThunk.fulfilled, (state, action) => {
        state.otherUsers =
          action.payload?.responseData ??
          action.payload?.users ??
          [];
      });
  },
});

export const { logoutUser } = userSlice.actions;
export default userSlice.reducer;

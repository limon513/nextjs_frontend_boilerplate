import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: null,
};

export const authSlice = createSlice({
  name: "authentication",
  initialState,
  reducers: {
    setUser: (state, action) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
    },
    removeUser: (state) => {
      (state.user = null), (state.token = null);
    },
  },
});

export default authSlice.reducer;
export const { setUser, removeUser } = authSlice.actions;

export const userToken = (state) => state?.auth?.token;
export const currentUser = (state) => state?.auth?.user;

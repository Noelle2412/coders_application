import { createSlice } from "@reduxjs/toolkit";

const getInitialUser = () => {
  try {
    const storedUser = localStorage.getItem("current_user");
    return storedUser ? JSON.parse(storedUser) : null;
  } catch (e) {
    console.error("Failed to parse stored user from localStorage:", e);
    return null;
  }
};

// Sessions saved without a token (from before the backend login) cannot call the
// API, so they are treated as logged out and the user has to sign in again.
const storedUser = getInitialUser();
const initialUser = storedUser?.token ? storedUser : null;

const initialState = {
  user: initialUser,
  token: initialUser?.token ?? null,
  isAuthenticated: !!initialUser,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signup: (state, action) => {
      state.user = action.payload;
      state.token = action.payload?.token ?? null;
      state.isAuthenticated = true;
      try {
        localStorage.setItem("current_user", JSON.stringify(action.payload));
      } catch (e) {
        console.error("Failed to save user to localStorage:", e);
      }
    },
    signin: (state, action) => {
      state.user = action.payload;
      state.token = action.payload?.token ?? null;
      state.isAuthenticated = true;
      try {
        localStorage.setItem("current_user", JSON.stringify(action.payload));
      } catch (e) {
        console.error("Failed to save user to localStorage:", e);
      }
    },
    signout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      try {
        localStorage.removeItem("current_user");
      } catch (e) {
        console.error("Failed to remove user from localStorage:", e);
      }
    },
  },
});

export const { signup, signin, signout } = authSlice.actions;

export default authSlice.reducer;

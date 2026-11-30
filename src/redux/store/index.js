import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import themeReducer from "./slices/themeSlice";
import { gqlApi } from "../api/gqlApi";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    [gqlApi.reducerPath]: gqlApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(gqlApi.middleware),
});

export default store;

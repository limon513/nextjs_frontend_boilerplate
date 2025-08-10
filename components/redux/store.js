import { persistStore } from "redux-persist";
import rootreducer from "./reducer/rootreducer";
import baseApi from "./services/baseApi";
import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
  reducer: rootreducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "persist/PERSIST",
          "persist/REGISTER",
          "persist/REHYDRATE",
        ],
      },
    }).concat(baseApi.middleware),
});

export const persistor = persistStore(store);

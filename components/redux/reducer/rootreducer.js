import { combineReducers } from "@reduxjs/toolkit";
import baseApi from "../services/baseApi";
import storage from "redux-persist/lib/storage";
import persistReducer from "redux-persist/es/persistReducer";
import authReducer from "../Features/authentication";
import studentInfoReducer from "../Features/studentInfoData";
import syncDataReducer from "../Features/syncTime";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth"],
};

const rootReducer = combineReducers({
  auth: authReducer,
  syncValue: syncDataReducer,
  studentInfo: studentInfoReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

export default persistReducer(persistConfig, rootReducer);

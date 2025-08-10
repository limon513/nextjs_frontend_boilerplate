import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  time: 3,
};

export const syncDataSlice = createSlice({
  name: "syncDataInfo",
  initialState,
  reducers: {
    setSyncTime: (state, action) => {
      const { time } = action.payload;
      state.time = time;
    },
  },
});

export default syncDataSlice.reducer;
export const { setSyncTime } = syncDataSlice.actions;

export const currentSyncTime = (state) => state?.syncValue?.time;

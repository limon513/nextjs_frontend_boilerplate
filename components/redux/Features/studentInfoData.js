import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
};

export const studentInfoDataSlice = createSlice({
  name: "studentInfoDataValue",
  initialState,
  reducers: {
    setCurrentStudentInfo: (state, action) => {
      const { user } = action.payload;
      state.user = user;
    },
    removeStudentInfo: (state) => {
      state.user = null;
    },
  },
});

export default studentInfoDataSlice.reducer;
export const { setCurrentStudentInfo, removeStudentInfo } =
  studentInfoDataSlice.actions;

export const currentStudentInfo = (state) => state?.studentInfo?.user;

import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import classReducer from "../features/classes/classSlice";
import assignmentReducer from "../features/assignments/assignmentSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    classes: classReducer,
    assignments: assignmentReducer,
  },
});

export default store;

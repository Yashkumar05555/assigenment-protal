import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  apiGetAssignments,
  apiAddAssignment,
  apiAddSubmission,
  apiGetSubmissions,
  apiGradeSubmission,
} from "../../services/mockApi";

// --- Async Thunks ---
export const fetchAssignments = createAsyncThunk("assignments/fetchAssignments", async (classId) => {
  return await apiGetAssignments(classId);
});

export const addAssignment = createAsyncThunk("assignments/addAssignment", async (data) => {
  return await apiAddAssignment(data);
});

export const fetchSubmissions = createAsyncThunk("assignments/fetchSubmissions", async (assignmentId) => {
  return await apiGetSubmissions(assignmentId);
});

export const addSubmission = createAsyncThunk("assignments/addSubmission", async (data) => {
  return await apiAddSubmission(data);
});

export const gradeSubmission = createAsyncThunk("assignments/gradeSubmission", async ({ submissionId, grade }) => {
  return await apiGradeSubmission(submissionId, grade);
});

// --- Slice ---
const assignmentSlice = createSlice({
  name: "assignments",
  initialState: {
    items: [],
    submissions: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAssignments.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAssignments.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(addAssignment.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(fetchSubmissions.fulfilled, (state, action) => {
        state.submissions = action.payload;
      })
      .addCase(addSubmission.fulfilled, (state, action) => {
        state.submissions.push(action.payload);
      })
      .addCase(gradeSubmission.fulfilled, (state, action) => {
        const idx = state.submissions.findIndex((s) => s.id === action.payload.id);
        if (idx !== -1) state.submissions[idx] = action.payload;
      });
  },
});

export default assignmentSlice.reducer;

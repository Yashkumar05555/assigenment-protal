import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiGetClasses, apiAddClass } from "../../services/mockApi";

export const fetchClasses = createAsyncThunk("classes/fetchClasses", async () => {
  return await apiGetClasses();
});

export const addClass = createAsyncThunk("classes/addClass", async (cls) => {
  return await apiAddClass(cls);
});

const classSlice = createSlice({
  name: "classes",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchClasses.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchClasses.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchClasses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addClass.fulfilled, (state, action) => {
        state.items.push(action.payload);
      });
  },
});

export default classSlice.reducer;

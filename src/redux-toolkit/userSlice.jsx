import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const userFetch = createAsyncThunk("users/userFetch", async () => {
  const { data } = await axios.get(
    "https://jsonplaceholder.typicode.com/todos"
  );
  return data;
});

const userSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    isLoading: false,
    isError: null,
    show: true,
  },
  reducers: {
    users_Visible: (state) => {
      state.show = !state.show;
    },
  },

  extraReducers: (build) => {
    build
      .addCase(userFetch.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(userFetch.fulfilled, (state, action) => {
        state.isLoading = false;
        state.users = action.payload;
      })
      .addCase(userFetch.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.error.message;
      });
  },
});

export const { users_Visible } = userSlice.actions;
export const userReducer = userSlice.reducer;

import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import { fetchArticles, type IAuthor } from "feature/shared";

export const usersAdapter = createEntityAdapter<IAuthor>();

export const slice = createSlice({
  name: "users",
  initialState: usersAdapter.getInitialState(),
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchArticles.fulfilled, (state, action) => {
      if (action.payload.users) {
        usersAdapter.upsertMany(state, action.payload.users);
      }
    });
  },
});

export const usersReducer = slice.reducer;

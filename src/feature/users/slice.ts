import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import { fetchArticle, type IAuthor } from "feature/shared";

export const usersAdapter = createEntityAdapter<IAuthor>();

export const slice = createSlice({
  name: "users",
  initialState: usersAdapter.getInitialState(),
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchArticle.fulfilled, (state, action) => {
      // And handle the same fetch result by inserting the users here
      if (action.payload.users) {
        usersAdapter.upsertMany(state, action.payload.users);
      }
    });
  },
});

export const usersReducer = slice.reducer;

import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import { api } from "app/api";
import { fetchArticles, type IAuthor } from "feature/shared";

export const usersAdapter = createEntityAdapter<IAuthor>();

export const slice = createSlice({
  name: "users",
  initialState: usersAdapter.getInitialState(),
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Keep existing thunk support
      .addCase(fetchArticles.fulfilled, (state, action) => {
        if (action.payload.users) {
          usersAdapter.upsertMany(state, action.payload.users);
        }
      })
      // Add RTK Query support
      .addMatcher(api.endpoints.getData.matchFulfilled, (state, action) => {
        usersAdapter.upsertMany(
          state,
          Object.values(action.payload.users.entities)
        );
      });
  },
});

export const usersReducer = slice.reducer;

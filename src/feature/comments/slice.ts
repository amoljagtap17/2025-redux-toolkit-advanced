import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import { api } from "app/api";
import { addComment, fetchArticles, type IComment } from "feature/shared";

const commentsAdapter = createEntityAdapter<IComment>();

export const slice = createSlice({
  name: "comments",
  initialState: commentsAdapter.getInitialState(),
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Keep existing thunk support
      .addCase(fetchArticles.fulfilled, (state, action) => {
        if (action.payload.comments) {
          commentsAdapter.upsertMany(state, action.payload.comments);
        }
      })
      .addCase(addComment.fulfilled, (state, action) => {
        commentsAdapter.addOne(state, action.payload.comment);
      })
      // Add RTK Query support
      .addMatcher(api.endpoints.getData.matchFulfilled, (state, action) => {
        commentsAdapter.upsertMany(
          state,
          Object.values(action.payload.comments.entities)
        );
      });
  },
});

export const commentsReducer = slice.reducer;

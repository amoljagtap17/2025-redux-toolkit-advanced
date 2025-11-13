import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import { fetchArticle } from "feature/shared";

const commentsAdapter = createEntityAdapter();

export const slice = createSlice({
  name: "comments",
  initialState: commentsAdapter.getInitialState(),
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchArticle.fulfilled, (state, action) => {
      // Same for the comments
      if (action.payload.comments) {
        commentsAdapter.upsertMany(state, action.payload.comments);
      }
    });
  },
});

export const commentsReducer = slice.reducer;

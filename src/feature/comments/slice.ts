import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import { addComment, fetchArticles, type IComment } from "feature/shared";

const commentsAdapter = createEntityAdapter<IComment>();

export const slice = createSlice({
  name: "comments",
  initialState: commentsAdapter.getInitialState(),
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchArticles.fulfilled, (state, action) => {
        if (action.payload.comments) {
          commentsAdapter.upsertMany(state, action.payload.comments);
        }
      })
      .addCase(addComment.fulfilled, (state, action) => {
        commentsAdapter.addOne(state, action.payload.comment);
      });
  },
});

export const commentsReducer = slice.reducer;

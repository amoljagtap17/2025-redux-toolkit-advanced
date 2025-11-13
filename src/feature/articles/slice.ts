import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import { fetchArticle } from "feature/shared";

const articlesAdapter = createEntityAdapter();

export const slice = createSlice({
  name: "articles",
  initialState: articlesAdapter.getInitialState(),
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchArticle.fulfilled, (state, action) => {
      // Handle the fetch result by inserting the articles here
      if (action.payload.articles) {
        articlesAdapter.upsertMany(state, action.payload.articles);
      }
    });
  },
});

export const articlesReducer = slice.reducer;

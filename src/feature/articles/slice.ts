import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import { fetchArticles, type IArticle } from "feature/shared";

const articlesAdapter = createEntityAdapter<IArticle>();

export const slice = createSlice({
  name: "articles",
  initialState: articlesAdapter.getInitialState(),
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchArticles.fulfilled, (state, action) => {
      if (action.payload.articles) {
        articlesAdapter.upsertMany(state, action.payload.articles);
      }
    });
  },
});

export const articlesReducer = slice.reducer;

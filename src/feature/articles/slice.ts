import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import { api } from "app/api";
import { addComment, fetchArticles, type IArticle } from "feature/shared";

const articlesAdapter = createEntityAdapter<IArticle>();

export const slice = createSlice({
  name: "articles",
  initialState: articlesAdapter.getInitialState(),
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Keep existing thunk support
      .addCase(fetchArticles.fulfilled, (state, action) => {
        if (action.payload.articles) {
          articlesAdapter.upsertMany(state, action.payload.articles);
        }
      })
      .addCase(addComment.fulfilled, (state, action) => {
        // Update the article to include the new comment ID
        const { articleId, comment } = action.payload;
        const article = state.entities[articleId];
        if (article) {
          articlesAdapter.updateOne(state, {
            id: articleId,
            changes: {
              commentIds: [...article.commentIds, comment.id],
            },
          });
        }
      })
      // Add RTK Query support
      .addMatcher(api.endpoints.getData.matchFulfilled, (state, action) => {
        articlesAdapter.upsertMany(
          state,
          Object.values(action.payload.articles.entities)
        );
      });
  },
});

export const articlesReducer = slice.reducer;

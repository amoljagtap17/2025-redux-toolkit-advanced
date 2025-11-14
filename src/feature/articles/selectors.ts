import { createEntityAdapter, createSelector } from "@reduxjs/toolkit";
import type { RootState } from "app/redux";
import type { IArticle } from "feature/shared";

const articlesAdapter = createEntityAdapter<IArticle>();

export const {
  selectById: selectArticleById,
  selectIds: selectArticleIds,
  selectEntities: selectArticleEntities,
  selectAll: selectAllArticles,
  selectTotal: selectTotalArticles,
} = articlesAdapter.getSelectors((state: RootState) => state.articles);

// Selector to get articles by author ID
export const selectArticlesByAuthorId = createSelector(
  [selectAllArticles, (_state: RootState, authorId: number) => authorId],
  (articles, authorId) =>
    articles.filter((article) => article.authorId === authorId)
);

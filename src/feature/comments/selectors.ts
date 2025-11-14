import { createEntityAdapter, createSelector } from "@reduxjs/toolkit";
import type { RootState } from "app/redux";
import type { IComment } from "feature/shared";

const commentsAdapter = createEntityAdapter<IComment>();

export const {
  selectById: selectCommentById,
  selectIds: selectCommentIds,
  selectEntities: selectCommentEntities,
  selectAll: selectAllComments,
  selectTotal: selectTotalComments,
} = commentsAdapter.getSelectors((state: RootState) => state.comments);

// Selector to get comments by IDs
export const selectCommentsByIds = createSelector(
  [selectAllComments, (_state: RootState, commentIds: number[]) => commentIds],
  (comments, commentIds) =>
    comments.filter((comment) => commentIds.includes(comment.id))
);

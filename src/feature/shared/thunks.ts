import { createAsyncThunk } from "@reduxjs/toolkit";
import { normalize } from "normalizr";
import { axiosInstance } from "utils/axios";
import { articleEntity, commentEntity, userEntity } from "./entities";
import type { IArticle, IComment } from "./types";

export const fetchArticles = createAsyncThunk(
  "articles/fetchArticles",
  async () => {
    const { data } = await axiosInstance.get(`/data`);

    // Normalize each entity type separately - no transformation needed
    const normalizedArticles = normalize(data.articles, [articleEntity]);
    const normalizedUsers = normalize(data.users, [userEntity]);
    const normalizedComments = normalize(data.comments, [commentEntity]);

    // Combine all normalized entities
    const entities = {
      articles: normalizedArticles.entities.articles || {},
      users: normalizedUsers.entities.users || {},
      comments: normalizedComments.entities.comments || {},
    };

    /* console.log("aj - all articles normalized::", {
      entities,
      result: normalizedArticles.result,
    }); */

    return entities;
  }
);

export const addComment = createAsyncThunk(
  "comments/addComment",
  async ({ articleId, text }: { articleId: number; text: string }) => {
    // Create new comment object
    const newComment: IComment = {
      id: Date.now(), // Simple ID generation for demo
      text: text.trim(),
    };

    // Get current data from the server
    const { data: currentData } = await axiosInstance.get(`/data`);

    // Add the new comment to the comments array
    const updatedComments = [...currentData.comments, newComment];

    // Find and update the article to include the new comment ID
    const updatedArticles = currentData.articles.map((article: IArticle) => {
      if (article.id === articleId) {
        return {
          ...article,
          commentIds: [...article.commentIds, newComment.id],
        };
      }
      return article;
    });

    // Update the entire data structure
    const updatedData = {
      ...currentData,
      comments: updatedComments,
      articles: updatedArticles,
    };

    // Put the updated data back to the server
    await axiosInstance.put(`/data`, updatedData);

    return {
      comment: newComment,
      articleId,
    };
  }
);

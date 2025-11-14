import { createAsyncThunk } from "@reduxjs/toolkit";
import { normalize } from "normalizr";
import { axiosInstance } from "utils/axios";
import { articleEntity, commentEntity, userEntity } from "./entities";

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

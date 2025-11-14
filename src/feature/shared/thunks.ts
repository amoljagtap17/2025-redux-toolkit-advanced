import { createAsyncThunk } from "@reduxjs/toolkit";
import { normalize } from "normalizr";
import { axiosInstance } from "utils/axios";
import { articleEntity } from "./entities";
import type { IArticle, IAuthor, IComment } from "./types";

export const fetchArticle = createAsyncThunk(
  "articles/fetchArticle",
  async (id: string) => {
    const { data } = await axiosInstance.get(`/articles/${id}`);

    console.log("aj - data::", data);

    // Normalize the data so reducers can load a predictable payload, like:
    // `action.payload = { users: {}, articles: {}, comments: {} }`
    const normalized = normalize<
      any,
      {
        articles: { [key: string]: IArticle };
        users: { [key: string]: IAuthor };
        comments: { [key: string]: IComment };
      }
    >(data, articleEntity);

    console.log("aj - normalized::", normalized);

    return normalized.entities;
  }
);

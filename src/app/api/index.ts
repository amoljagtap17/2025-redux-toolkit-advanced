import type { EntityState } from "@reduxjs/toolkit";
import { createApi } from "@reduxjs/toolkit/query/react";
import {
  articleEntity,
  commentEntity,
  userEntity,
  type IArticle,
  type IAuthor,
  type IComment,
} from "feature/shared";
import { normalize } from "normalizr";
import { axiosBaseQuery } from "utils/axios";

const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

interface IDataResponse {
  articles: IArticle[];
  users: IAuthor[];
  comments: IComment[];
}

// Combined EntityState structure for all normalized data
interface CombinedEntityState {
  articles: EntityState<IArticle, string | number>;
  users: EntityState<IAuthor, string | number>;
  comments: EntityState<IComment, string | number>;
}

export const api = createApi({
  reducerPath: "api",
  baseQuery: axiosBaseQuery({
    baseUrl,
  }),
  endpoints: (build) => ({
    getData: build.query<CombinedEntityState, void>({
      query: () => ({ url: "/data", method: "get" }),
      transformResponse: (data: IDataResponse): CombinedEntityState => {
        const normalizedArticles = normalize(data.articles, [articleEntity]);
        const normalizedUsers = normalize(data.users, [userEntity]);
        const normalizedComments = normalize(data.comments, [commentEntity]);

        // Create EntityState structure for each entity type
        const entities: CombinedEntityState = {
          articles: {
            ids: normalizedArticles.result || [],
            entities: normalizedArticles.entities.articles || {},
          },
          users: {
            ids: normalizedUsers.result || [],
            entities: normalizedUsers.entities.users || {},
          },
          comments: {
            ids: normalizedComments.result || [],
            entities: normalizedComments.entities.comments || {},
          },
        };

        return entities;
      },
    }),
  }),
});

export const { useGetDataQuery } = api;

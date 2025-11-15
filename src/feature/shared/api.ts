import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { normalize } from "normalizr";
import { articleEntity, commentEntity, userEntity } from "./entities";
import type { IArticle, IAuthor, IComment } from "./types";

interface ApiResponse {
  data: {
    articles: IArticle[];
    users: IAuthor[];
    comments: IComment[];
  };
}

interface NormalizedEntities {
  articles: Record<string, IArticle>;
  users: Record<string, IAuthor>;
  comments: Record<string, IComment>;
}

export const articlesApi = createApi({
  reducerPath: "articlesApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:4000/", // Adjust port as needed
  }),
  tagTypes: ["Articles", "Comments", "Users"],
  endpoints: (builder) => ({
    // Fetch all data with normalization
    fetchAllData: builder.query<NormalizedEntities, void>({
      query: () => "data",
      transformResponse: (response: ApiResponse) => {
        const { data } = response;

        // Normalize each entity type separately - same logic as thunk
        const normalizedArticles = normalize(data.articles, [articleEntity]);
        const normalizedUsers = normalize(data.users, [userEntity]);
        const normalizedComments = normalize(data.comments, [commentEntity]);

        // Combine all normalized entities
        const entities: NormalizedEntities = {
          articles: normalizedArticles.entities.articles || {},
          users: normalizedUsers.entities.users || {},
          comments: normalizedComments.entities.comments || {},
        };

        return entities;
      },
      providesTags: ["Articles", "Comments", "Users"],
    }),

    // Add comment mutation
    addComment: builder.mutation<
      { comment: IComment; articleId: number },
      { articleId: number; text: string }
    >({
      queryFn: async (
        { articleId, text },
        _queryApi,
        _extraOptions,
        baseQuery
      ) => {
        try {
          // Create new comment object
          const newComment: IComment = {
            id: Date.now(),
            text: text.trim(),
          };

          // Get current data from the server
          const currentDataResult = await baseQuery("data");
          if (currentDataResult.error)
            return { error: currentDataResult.error };

          const currentData = (currentDataResult.data as ApiResponse).data;

          // Add the new comment to the comments array
          const updatedComments = [...currentData.comments, newComment];

          // Find and update the article to include the new comment ID
          const updatedArticles = currentData.articles.map(
            (article: IArticle) => {
              if (article.id === articleId) {
                return {
                  ...article,
                  commentIds: [...article.commentIds, newComment.id],
                };
              }
              return article;
            }
          );

          // Update the entire data structure
          const updatedData = {
            ...currentData,
            comments: updatedComments,
            articles: updatedArticles,
          };

          // Put the updated data back to the server
          const updateResult = await baseQuery({
            url: "data",
            method: "PUT",
            body: updatedData,
          });

          if (updateResult.error) return { error: updateResult.error };

          return {
            data: {
              comment: newComment,
              articleId,
            },
          };
        } catch (error) {
          return { error: { status: "CUSTOM_ERROR", error: String(error) } };
        }
      },
      invalidatesTags: ["Articles", "Comments"],
    }),
  }),
});

export const { useFetchAllDataQuery, useAddCommentMutation } = articlesApi;

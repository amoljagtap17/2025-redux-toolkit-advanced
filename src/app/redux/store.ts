import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { api } from "app/api";
import { articlesReducer } from "feature/articles";
import { commentsReducer } from "feature/comments";
import { usersReducer } from "feature/users";

const rootReducer = combineReducers({
  articles: articlesReducer,
  users: usersReducer,
  comments: commentsReducer,
  [api.reducerPath]: api.reducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

store.subscribe(() => {
  console.log("State changed:", store.getState());
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

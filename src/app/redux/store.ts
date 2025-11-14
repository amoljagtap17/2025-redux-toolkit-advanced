import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { articlesReducer } from "feature/articles";
import { commentsReducer } from "feature/comments";
import { usersReducer } from "feature/users";

const rootReducer = combineReducers({
  articles: articlesReducer,
  users: usersReducer,
  comments: commentsReducer,
});

export const store = configureStore({
  reducer: rootReducer,
});

store.subscribe(() => {
  console.log("State changed:", store.getState());
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

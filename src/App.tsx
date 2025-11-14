import { useAppDispatch } from "app/redux";
import { fetchArticle } from "feature/shared";
import { UsersList } from "feature/users";
import { useEffect } from "react";

export function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    console.log("aj - App mounted, fetching article");

    dispatch(fetchArticle("1"));
  }, [dispatch]);

  console.log("aj - App rendered");

  return (
    <div className="App">
      <h1>Welcome to Redux Toolkit Advanced Patterns!</h1>
      <UsersList />
    </div>
  );
}

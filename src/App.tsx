import { useAppDispatch } from "app/redux";
import { fetchArticles } from "feature/shared";
import { UsersList } from "feature/users";
import { useEffect } from "react";

export function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchArticles());
  }, [dispatch]);

  return (
    <div className="App">
      <UsersList />
    </div>
  );
}

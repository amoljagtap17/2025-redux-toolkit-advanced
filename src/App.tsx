// import { useAppDispatch } from "app/redux";
// import { fetchArticles } from "feature/shared";
import { useGetDataQuery } from "app/api";
import { UsersList } from "feature/users";
// import { useEffect } from "react";

export function App() {
  const { data, error, isFetching } = useGetDataQuery();

  return (
    <div className="App">
      {error ? (
        <>Oh no, there was an error</>
      ) : isFetching ? (
        <>Loading...</>
      ) : data ? (
        <UsersList />
      ) : null}
    </div>
  );
}

/* export function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchArticles());
  }, [dispatch]);

  return (
    <div className="App">
      <UsersList />
    </div>
  );
} */

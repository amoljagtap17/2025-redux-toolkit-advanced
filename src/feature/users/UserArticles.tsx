import type { RootState } from "app/redux";
import { selectArticlesByAuthorId } from "feature/articles";
import type { IAuthor } from "feature/shared";
import { useSelector } from "react-redux";
import { ArticleWithComments } from "./ArticleWithComments";

interface UserArticlesProps {
  user: IAuthor;
}

export function UserArticles({ user }: UserArticlesProps) {
  // Get articles authored by this user
  const userArticles = useSelector((state: RootState) =>
    selectArticlesByAuthorId(state, user.id)
  );

  if (userArticles.length === 0) {
    return (
      <div style={{ marginLeft: 20, marginTop: 10, color: "#666" }}>
        <em>No articles by {user.first_name}</em>
      </div>
    );
  }

  return (
    <div style={{ marginLeft: 20, marginTop: 10 }}>
      <h4>
        Articles by {user.first_name} ({userArticles.length}):
      </h4>
      {userArticles.map((article) => (
        <ArticleWithComments key={article.id} article={article} />
      ))}
    </div>
  );
}

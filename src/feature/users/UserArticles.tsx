import type { RootState } from "app/redux";
import { Heading, Paragraph } from "components/lib";
import { selectArticlesByAuthorId } from "feature/articles";
import type { IAuthor } from "feature/shared";
import { useSelector } from "react-redux";
import { ArticleWithComments } from "./ArticleWithComments";
import styles from "./UserArticles.module.css";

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
      <div className={styles.container}>
        <Paragraph
          color="secondary"
          weight="italic"
          className={styles.emptyState}
        >
          No articles by {user.first_name}
        </Paragraph>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Heading level={4} color="primary">
        Articles by {user.first_name} ({userArticles.length}):
      </Heading>
      <div className={styles.articlesGrid}>
        {userArticles.map((article) => (
          <ArticleWithComments key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}

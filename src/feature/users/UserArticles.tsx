import type { RootState } from "app/redux";
import { Button, Heading, Paragraph } from "components/lib";
import { selectArticlesByAuthorId } from "feature/articles";
import type { IAuthor } from "feature/shared";
import { useState } from "react";
import { useSelector } from "react-redux";
import { AddArticleForm } from "./AddArticleForm";
import { ArticleWithComments } from "./ArticleWithComments";
import styles from "./UserArticles.module.css";

interface UserArticlesProps {
  user: IAuthor;
}

export function UserArticles({ user }: UserArticlesProps) {
  const [showAddForm, setShowAddForm] = useState(false);

  // Get articles authored by this user
  const userArticles = useSelector((state: RootState) =>
    selectArticlesByAuthorId(state, user.id)
  );

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Heading level={4} color="primary">
          Articles by {user.first_name} ({userArticles.length})
        </Heading>
        <Button
          variant="primary"
          onClick={() => setShowAddForm(!showAddForm)}
          className={styles.addButton}
        >
          {showAddForm ? "Cancel" : "Add Article"}
        </Button>
      </div>

      {showAddForm && (
        <AddArticleForm user={user} onCancel={() => setShowAddForm(false)} />
      )}

      {userArticles.length === 0 ? (
        <Paragraph
          color="secondary"
          weight="italic"
          className={styles.emptyState}
        >
          No articles by {user.first_name}
        </Paragraph>
      ) : (
        <div className={styles.articlesGrid}>
          {userArticles.map((article) => (
            <ArticleWithComments key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}

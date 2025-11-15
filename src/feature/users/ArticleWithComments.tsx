import type { RootState } from "app/redux";
import { Button, Card, Heading, Paragraph } from "components/lib";
import { selectCommentsByIds } from "feature/comments";
import type { IArticle } from "feature/shared";
import { useState } from "react";
import { useSelector } from "react-redux";
import { AddCommentForm } from "./AddCommentForm";
import styles from "./ArticleWithComments.module.css";

interface ArticleWithCommentsProps {
  article: IArticle;
}

export function ArticleWithComments({ article }: ArticleWithCommentsProps) {
  const [showAddComment, setShowAddComment] = useState(false);

  // Get comments for this specific article
  const articleComments = useSelector((state: RootState) =>
    selectCommentsByIds(state, article.commentIds)
  );

  return (
    <Card size="small">
      <Heading level={5}>{article.title}</Heading>
      <Paragraph>{article.content}</Paragraph>

      <div className={styles.commentActions}>
        <Heading level={6} color="secondary">
          Comments ({articleComments.length}):
        </Heading>
        <Button
          variant="secondary"
          onClick={() => setShowAddComment(!showAddComment)}
          className={styles.addCommentButton}
        >
          {showAddComment ? "Cancel" : "+ Add Comment"}
        </Button>
      </div>

      {showAddComment && (
        <AddCommentForm
          articleId={article.id}
          onCancel={() => setShowAddComment(false)}
        />
      )}

      {articleComments.length > 0 && (
        <>
          {articleComments.map((comment) => (
            <div key={comment.id} className={styles.commentItem}>
              <Paragraph size="small" weight="italic" color="secondary">
                "{comment.text}"
              </Paragraph>
            </div>
          ))}
        </>
      )}
    </Card>
  );
}

import type { RootState } from "app/redux";
import { Card, Heading, Paragraph } from "components/lib";
import { selectCommentsByIds } from "feature/comments";
import type { IArticle } from "feature/shared";
import { useSelector } from "react-redux";
import styles from "./ArticleWithComments.module.css";

interface ArticleWithCommentsProps {
  article: IArticle;
}

export function ArticleWithComments({ article }: ArticleWithCommentsProps) {
  // Get comments for this specific article
  const articleComments = useSelector((state: RootState) =>
    selectCommentsByIds(state, article.commentIds)
  );

  return (
    <Card size="small">
      <Heading level={5}>{article.title}</Heading>
      <Paragraph>{article.content}</Paragraph>

      {articleComments.length > 0 && (
        <>
          <Heading level={6} color="secondary">
            Comments ({articleComments.length}):
          </Heading>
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

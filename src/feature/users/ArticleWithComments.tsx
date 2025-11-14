import type { RootState } from "app/redux";
import { selectCommentsByIds } from "feature/comments";
import type { IArticle } from "feature/shared";
import { useSelector } from "react-redux";

interface ArticleWithCommentsProps {
  article: IArticle;
}

export function ArticleWithComments({ article }: ArticleWithCommentsProps) {
  // Get comments for this specific article
  const articleComments = useSelector((state: RootState) =>
    selectCommentsByIds(state, article.commentIds)
  );

  return (
    <div
      style={{
        marginBottom: 15,
        padding: 10,
        border: "1px solid #ddd",
        borderRadius: 5,
      }}
    >
      <h5>{article.title}</h5>
      <p>{article.content}</p>

      {articleComments.length > 0 && (
        <>
          <h6>Comments ({articleComments.length}):</h6>
          {articleComments.map((comment) => (
            <div
              key={comment.id}
              style={{
                marginLeft: 10,
                fontStyle: "italic",
                padding: 5,
                backgroundColor: "#f9f9f9",
                marginBottom: 5,
                borderRadius: 3,
              }}
            >
              "{comment.text}"
            </div>
          ))}
        </>
      )}
    </div>
  );
}

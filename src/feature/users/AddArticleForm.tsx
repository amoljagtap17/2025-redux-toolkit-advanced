import { Button, Input, Label } from "components/lib";
import { addArticle } from "feature/articles";
import type { IAuthor } from "feature/shared";
import { useState } from "react";
import { useDispatch } from "react-redux";
import styles from "./AddArticleForm.module.css";

interface AddArticleFormProps {
  user: IAuthor;
  onCancel?: () => void;
}

export function AddArticleForm({ user, onCancel }: AddArticleFormProps) {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      return;
    }

    setIsLoading(true);

    // Simulate a small delay for UX (optional)
    await new Promise((resolve) => setTimeout(resolve, 300));

    dispatch(
      addArticle({
        title: title.trim(),
        content: content.trim(),
        authorId: user.id,
      })
    );

    // Reset form
    setTitle("");
    setContent("");
    setIsLoading(false);

    // Call onCancel to close the form if provided
    onCancel?.();
  };

  const handleCancel = () => {
    setTitle("");
    setContent("");
    onCancel?.();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`${styles.form} ${isLoading ? styles.loading : ""}`}
    >
      <div className={styles.inputContainer}>
        <Label htmlFor="article-title">Article Title</Label>
        <Input
          id="article-title"
          type="text"
          value={title}
          onChange={(value) => setTitle(value)}
          placeholder="Enter article title..."
          disabled={isLoading}
          size="medium"
        />
      </div>

      <div className={styles.inputContainer}>
        <Label htmlFor="article-content">Article Content</Label>
        <textarea
          id="article-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your article content..."
          disabled={isLoading}
          className={styles.textarea}
          rows={6}
        />
      </div>

      <div className={styles.buttonContainer}>
        <Button
          type="submit"
          variant="primary"
          disabled={!title.trim() || !content.trim() || isLoading}
        >
          {isLoading ? "Adding..." : "Add Article"}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={handleCancel}
            disabled={isLoading}
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}

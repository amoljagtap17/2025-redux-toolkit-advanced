import type { AppDispatch } from "app/redux";
import { Button, Input, Label } from "components/lib";
import { addComment } from "feature/shared";
import { useState } from "react";
import { useDispatch } from "react-redux";
import styles from "./AddCommentForm.module.css";

interface AddCommentFormProps {
  articleId: number;
  onCancel: () => void;
}

export function AddCommentForm({ articleId, onCancel }: AddCommentFormProps) {
  const [commentText, setCommentText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  const handleSubmit = async () => {
    if (!commentText.trim()) return;

    setIsSubmitting(true);
    try {
      await dispatch(addComment({ articleId, text: commentText })).unwrap();
      setCommentText("");
      onCancel(); // Close form after successful submission
    } catch (error) {
      console.error("Failed to add comment:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setCommentText("");
    onCancel();
  };

  return (
    <div className={`${styles.form} ${isSubmitting ? styles.loading : ""}`}>
      <div className={styles.inputContainer}>
        <Label size="small" color="secondary">
          Add a comment:
        </Label>
        <Input
          value={commentText}
          onChange={setCommentText}
          placeholder="Type your comment here..."
          disabled={isSubmitting}
          size="small"
        />
      </div>
      <div className={styles.buttonContainer}>
        <Button
          variant="primary"
          onClick={handleSubmit}
          className={styles.submitButton}
        >
          {isSubmitting ? "Adding..." : "Add"}
        </Button>
        <Button
          variant="secondary"
          onClick={handleCancel}
          className={styles.cancelButton}
        >
          Cancel
        </Button>
      </div>
    </div>
  );
}

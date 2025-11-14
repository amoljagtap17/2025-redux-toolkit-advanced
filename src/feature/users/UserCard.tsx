import { Button, Card, Paragraph } from "components/lib";
import type { IAuthor } from "feature/shared";
import { useState } from "react";
import { UserArticles } from "./UserArticles";
import styles from "./UserCard.module.css";

interface UserCardProps {
  user: IAuthor;
}

export function UserCard({ user }: UserCardProps) {
  const [showArticles, setShowArticles] = useState(false);

  const cardHeader = (
    <div className={styles.cardHeader}>
      <div className={styles.userInfo}>
        <Paragraph size="medium" weight="bold">
          {`${user.first_name} ${user.last_name}`}
        </Paragraph>
        <Paragraph size="small" color="secondary" className={styles.email}>
          {user.email}
        </Paragraph>
      </div>
      <Button
        variant={showArticles ? "primary" : "secondary"}
        onClick={() => setShowArticles(!showArticles)}
      >
        {showArticles ? "Hide Articles" : "Show Articles"}
      </Button>
    </div>
  );

  return (
    <Card header={cardHeader}>
      {showArticles && <UserArticles user={user} />}
    </Card>
  );
}

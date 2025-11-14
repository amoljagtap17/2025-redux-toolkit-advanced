import type { IAuthor } from "feature/shared";
import { useState } from "react";
import { UserArticles } from "./UserArticles";

interface UserCardProps {
  user: IAuthor;
}

export function UserCard({ user }: UserCardProps) {
  const [showArticles, setShowArticles] = useState(false);

  return (
    <div
      style={{
        marginBottom: 15,
        padding: 10,
        border: "1px solid #eee",
        borderRadius: 5,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <strong>{`${user.first_name} ${user.last_name}`}</strong>
          <div style={{ fontSize: "0.9em", color: "#666" }}>{user.email}</div>
        </div>
        <button
          onClick={() => setShowArticles(!showArticles)}
          style={{
            padding: "5px 10px",
            border: "1px solid #007bff",
            backgroundColor: showArticles ? "#007bff" : "white",
            color: showArticles ? "white" : "#007bff",
            borderRadius: 3,
            cursor: "pointer",
          }}
        >
          {showArticles ? "Hide Articles" : "Show Articles"}
        </button>
      </div>

      {showArticles && <UserArticles user={user} />}
    </div>
  );
}

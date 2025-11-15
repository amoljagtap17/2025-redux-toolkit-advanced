import { Container, Heading, Label } from "components/lib";
import { useSelector } from "react-redux";
import { selectAllUsers, selectTotalUsers } from "./selectors";
import { UserCard } from "./UserCard";
import styles from "./UsersList.module.css";

export function UsersList() {
  const count = useSelector(selectTotalUsers);
  const users = useSelector(selectAllUsers);

  return (
    <Container size="large">
      <div className={styles.header}>
        <Heading level={2} color="primary">
          Users Directory
        </Heading>
        <Label size="large" color="secondary">
          There are <span className={styles.count}>{count}</span> users.{" "}
          {count === 0 && `Why don't you fetch some more?`}
        </Label>
      </div>

      <div className={styles.usersList}>
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </Container>
  );
}

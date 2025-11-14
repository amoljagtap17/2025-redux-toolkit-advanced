import { useSelector } from "react-redux";
import { selectAllUsers, selectTotalUsers } from "./selectors";
import { UserCard } from "./UserCard";

export function UsersList() {
  const count = useSelector(selectTotalUsers);
  const users = useSelector(selectAllUsers);

  return (
    <div style={{ padding: 20 }}>
      <div style={{ marginBottom: 20, fontSize: "1.2em" }}>
        There are{" "}
        <span style={{ fontWeight: "bold", color: "#007bff" }}>{count}</span>{" "}
        users. {count === 0 && `Why don't you fetch some more?`}
      </div>

      <div>
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

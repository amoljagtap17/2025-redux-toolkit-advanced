import { useSelector } from "react-redux";
import { selectAllUsers, selectTotalUsers } from "./selectors";

export function UsersList() {
  const count = useSelector(selectTotalUsers);
  const users = useSelector(selectAllUsers);

  return (
    <div>
      <div>
        There are <span>{count}</span> users.{" "}
        {count === 0 && `Why don't you fetch some more?`}
      </div>
      {users.map((user) => (
        <div key={user.id}>
          <div>{`${user.first_name} ${user.last_name}`}</div>
        </div>
      ))}
    </div>
  );
}

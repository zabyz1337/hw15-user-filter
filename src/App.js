import React, { useState, useCallback, useMemo } from "react";
import UserList from "./components/UserList";

function App() {
  const userList = [
    { id: 1, name: "Illia" },
    { id: 2, name: "Anna" },
    { id: 3, name: "Max" },
    { id: 4, name: "Olena" },
    { id: 5, name: "Denis" },
    { id: 6, name: "Sofia" },
  ];

  const [filter, setFilter] = useState("");

  const filterUsers = useCallback(
    (text) => {
      return userList.filter((user) =>
        user.name.toLowerCase().includes(text.toLowerCase()),
      );
    },
    [userList],
  );

  const filteredUsers = useMemo(() => {
    return filterUsers(filter);
  }, [filter, filterUsers]);

  return (
    <div style={styles.container}>
      <h1>User Filter App</h1>

      <input
        type="text"
        placeholder="Filter by name"
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
        style={styles.input}
      />

      <UserList users={filteredUsers} />
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    fontFamily: "Arial, sans-serif",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "20px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
};

export default App;

import React from "react";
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

  return (
    <div style={styles.container}>
      <h1>User Filter App</h1>
      <UserList users={userList} />
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    fontFamily: "Arial, sans-serif",
  },
};

export default App;

import React from "react";

function UserList({ users }) {
  return (
    <div style={styles.box}>
      <h2>User List</h2>
      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <ul style={styles.list}>
          {users.map((user) => (
            <li key={user.id} style={styles.item}>
              {user.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  box: {
    backgroundColor: "#f5f5f5",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  item: {
    padding: "8px 0",
    borderBottom: "1px solid #ddd",
  },
};

export default UserList;

import React, { useEffect, useState } from "react";

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isCancelled = false;
    async function loadUsers() {
      try {
        setIsLoading(true);
        setError("");
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }
        const data = await res.json();
        if (!isCancelled) {
          setUsers(data);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(err.message || "something went wrong");
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }
    loadUsers();
    return () => {
      isCancelled = true;
    };
  }, []);

  if (isLoading) return <p>Loading Users...</p>;
  if (error) return <p>error: {error}</p>;
  return (
    <div style={{ maxWidth: 600, margin: "60px auto", padding: 20 }}>
      <h2>Users</h2>
      <ol>
        {users.map((e) => (
          <li key={e.id} style={{ marginBottom: 10 }}>
            <p>{e.name}</p>
            <div>{e.email}</div>
            <div>{e.website}</div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default UsersList;

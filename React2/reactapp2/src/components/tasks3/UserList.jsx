import React from "react";

const UserList = ({ users }) => {
  return (
    <div>
      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        users.map((e, index) => <h1 key={index}>{e}</h1>)
      )}
    </div>
  );
};

export default UserList;

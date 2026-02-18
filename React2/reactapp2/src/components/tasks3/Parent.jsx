import React, { useState } from "react";
import SearchInput from "./SearchInput";
import UserList from "./UserList";

const Parent = () => {
  const usersArray = ["Nika", "Giorgi", "Luka", "Ana", "Mariam"];
  const [user, setUser] = useState("");

const filteredUsers = usersArray.filter((e) =>
  e.toLowerCase().includes(user.toLowerCase())
);

  return (
    <div>
      <SearchInput raxac={setUser} />
      <UserList users={filteredUsers} />
    </div>
  );
};

export default Parent;

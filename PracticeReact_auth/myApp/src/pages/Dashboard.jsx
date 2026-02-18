import React from "react";
import { useNavigate } from "react-router-dom";
import { path } from "../routes/web";

const Dashboard = () => {
  const navigate=useNavigate();
  function logout() {
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    localStorage.removeItem("password");
    navigate(path.register);
  }
  return (
    <div>
      <h1>You are logged in {localStorage.getItem("name")}</h1>;
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Dashboard;

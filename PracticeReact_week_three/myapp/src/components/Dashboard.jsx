import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const navigate=useNavigate();
  return (
    <h1>
      You are Logged in!
      <button
        onClick={() => {
          localStorage.removeItem("token");
          navigate("/login");
        }}
      >
        logout
      </button>
    </h1>
  );
};

export default Dashboard;

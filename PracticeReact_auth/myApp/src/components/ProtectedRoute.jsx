import React from "react";
import { Navigate } from "react-router-dom";
import { path } from "../routes/web";
const ProtectedRoute = ({ children }) => {
  
  const password=localStorage.getItem('token');
  if(!password){
    return <Navigate to={path.login} replace/>
  }
  return children;
};

export default ProtectedRoute;

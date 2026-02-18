import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Login from "./auth/Login";
import Posts from "./posts/Posts";
import PostAxios from "./posts/PostAxios";
import { Route, Routes } from "react-router-dom";
import Raxac from "./components/Login";
import Dashboard from "./components/Dashboard";
import ProtectedRoute from "./route/ProtectedRoute";
function App() {
  return (
    <>
      {/* <Login /> */}
      {/* <Posts/> */}
      {/* <PostAxios/> */}
      <Routes>
        <Route path="/login" element={<Raxac />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;

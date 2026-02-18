import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PostDetails from "./pages/PostDetails";
import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./component/ProtectedRoute";
import {paths} from './routes/path'
function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={paths.home} element={<Home />} />
        <Route path={paths.postDetails} element={<PostDetails />} />
      </Route>
      <Route
        path={paths.dashboard}
        element={
          <ProtectedRoute>
            {" "}
            <Dashboard />{" "}
          </ProtectedRoute>
        }
      />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;

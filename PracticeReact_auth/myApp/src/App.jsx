import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import PostDetails from "./pages/PostDetails";
import { path } from "./routes/web";
import ProtectedRoute from "./components/ProtectedRoute";
function App() {
  
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={path.home} element={<Home />} />
          <Route path={path.login} element={<Login />}/>
          <Route path={path.register} element={<Register />} />
        </Route>
        <Route
          path={path.dashboard}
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

import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Parent from "./components/Parent";
import Tasks2Parent from "./components/tasks2/Parent";
import Task3Parent from './components/tasks3/Parent'
function App() {
  return (
    <div>
      {/* <Parent /> */}
      {/* <Tasks2Parent /> */}
    <Task3Parent/>
    </div>
  );
}

export default App;

import Navbar from "./components/Navbar";

import { Outlet } from "react-router-dom";

import "./App.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <h1>Blog com React e Axios</h1>
      <div className="container">
        <Outlet />
      </div>
    </div>
  );
}

export default App;

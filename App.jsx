import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import AddStudent from "./AddStudent";
import "./App.css";

function App() {
  return (
    <Router>
      <div>
        <h2>Students Dashboard</h2>

        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/add">Add Student</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddStudent />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
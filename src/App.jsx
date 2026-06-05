import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useState } from "react";
import IssueCard from "./components/IssueCard";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import IssueDetail from "./pages/IssueDetail";

function App() {
  const issues = [
    { id: "bp", name: "High blood pressure", status: "Monitoring" },
    { id: "cancer", name: "Family history of cancer", status: "Active" },
    { id: "reflux", name: "Reflux", status: "Resolved" },
  ];

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard issues={issues} />} />
        <Route path="/issues/:id" element={<IssueDetail issues={issues} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App

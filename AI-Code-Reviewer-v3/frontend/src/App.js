import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Reviews from "./pages/Reviews";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white font-roboto relative overflow-hidden">
        <Navbar />

        {/* Neon animated background shapes */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-30 animate-pulse mix-blend-overlay"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-500 rounded-full blur-2xl opacity-25 animate-bounce mix-blend-overlay"></div>
        <div className="absolute top-20 right-40 w-64 h-64 bg-purple-500 rounded-full blur-3xl opacity-20 animate-spin-slow mix-blend-overlay"></div>

        <div className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/reviews" element={<Reviews />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

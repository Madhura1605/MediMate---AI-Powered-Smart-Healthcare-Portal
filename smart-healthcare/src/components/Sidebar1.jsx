// src/components/Sidebar.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, LogOut } from "lucide-react";

const Sidebar = () => {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      // Add logout logic here (e.g., clearing auth tokens if used)
      navigate("/");
    }
  };

  return (
    <>
      {/* Toggle Button (only on small screens) */}
      <button
        className="fixed top-4 left-4 z-50 lg:hidden text-white bg-blue-800 p-2 rounded"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>

      {/* Sidebar */}
      <div className="fixed top-0 left-0 h-screen w-64 bg-blue-800 text-white z-40 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0">
        <aside
          className={`${
            open ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0 h-full flex flex-col p-4 justify-between transition-transform duration-300`}
        >
          <div>
            {/* Logo and Title */}
            <div className="flex flex-col items-center justify-center mb-4">
              <img
                src="/images/logo2.png"
                alt="Logo"
                className="h-20 w-auto object-contain"
              />
              <h2 className="text-2xl font-bold mt-2">MediMate</h2>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col gap-3">
              <Link to="/dashboard" className="hover:bg-blue-700 px-4 py-2 rounded">Dashboard</Link>
              <Link to="/symptom-checker" className="hover:bg-blue-700 px-4 py-2 rounded">Symptom Checker</Link>
              <Link to="/chatbot" className="hover:bg-blue-700 px-4 py-2 rounded">AI Chatbot</Link>
              <Link to="/risk-predictor" className="hover:bg-blue-700 px-4 py-2 rounded">Disease Risk Predictor</Link>
              <Link to="/emergency" className="hover:bg-blue-700 px-4 py-2 rounded">Emergency Help</Link>
              <Link to="/appointment" className="hover:bg-blue-700 px-4 py-2 rounded">Book Appointment</Link>
              <Link to="/profile" className="hover:bg-blue-700 px-4 py-2 rounded">Profile</Link>
              
            </nav>
          </div>

          {/* Logout Button */}
          <div className="mt-4 border-t border-blue-600 pt-4">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 hover:bg-blue-700 px-4 py-2 rounded w-full"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </aside>
      </div>
    </>
  );
};

export default Sidebar;
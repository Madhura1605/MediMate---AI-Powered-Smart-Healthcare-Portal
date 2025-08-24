import React, { useState } from "react";
import Sidebar from "./Sidebar1";

const Layout = ({ children }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen">
      {/* Sidebar with slide animation */}
      <div
        className={`transition-all duration-300 ${
          isSidebarOpen ? "w-64" : "w-0"
        } overflow-hidden`}
      >
        <Sidebar />
      </div>

      {/* Content area with a toggle button */}
      <div className="flex-1 overflow-y-auto bg-slate-100 relative">
        <button
          className="absolute top-4 left-4 z-10 bg-blue-600 text-white px-3 py-1 rounded shadow-md"
          onClick={() => setSidebarOpen(!isSidebarOpen)}
        >
          {isSidebarOpen ? "Hide Menu" : "Show Menu"}
        </button>
        <div className={`p-6 pt-16 transition-all duration-300`}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;

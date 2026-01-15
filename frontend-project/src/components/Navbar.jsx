import React from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";

export default function Navbar({ setAuth }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } catch {}
    setAuth(false);
    navigate("/login");
  };

  return (
    <nav className="bg-black shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Left Links */}
        <div className="flex items-center space-x-8">
          {[
            ["Employees", "/employees"],
            ["Departments", "/departments"],
            ["Salaries", "/salaries"],
            ["Reports", "/reports"],
          ].map(([label, path]) => (
            <Link
              key={path}
              to={path}
              className="text-white text-sm font-medium hover:text-blue-400 pb-1 border-b-2 border-transparent hover:border-blue-400 transition"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="text-white bg-red-600 hover:bg-red-700 px-5 py-2 rounded-md text-sm shadow transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

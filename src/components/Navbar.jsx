import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-700 shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <h1 className="text-white text-2xl font-bold tracking-wide">
          Online Banking
        </h1>

        {/* Navigation Links */}
        <div className="space-x-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm font-medium ${
                isActive
                  ? "bg-blue-900 text-white"
                  : "text-white hover:bg-blue-600 hover:text-gray-100"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/login"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm font-medium ${
                isActive
                  ? "bg-blue-900 text-white"
                  : "text-white hover:bg-blue-600 hover:text-gray-100"
              }`
            }
          >
            Login
          </NavLink>

          <NavLink
            to="/signup"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm font-medium ${
                isActive
                  ? "bg-blue-900 text-white"
                  : "text-white hover:bg-blue-600 hover:text-gray-100"
              }`
            }
          >
            Signup
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm font-medium ${
                isActive
                  ? "bg-blue-900 text-white"
                  : "text-white hover:bg-blue-600 hover:text-gray-100"
              }`
            }
          >
            Dashboard
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

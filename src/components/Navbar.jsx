import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { LoginContext } from "../../LoginContext";

function Navbar() {
  const { flag } = useContext(LoginContext);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">Product Management</h1>

        <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/products">Products</NavLink></li>
          <li><NavLink to="/profile">Profile</NavLink></li>

          {flag === 0 ? (
            <li>
              <NavLink to="/login" className="bg-blue-600 px-3 py-2 text-white rounded">
                Login
              </NavLink>
            </li>
          ) : (
            <li>
              <NavLink to="/logout" className="bg-red-600 px-3 py-2 text-white rounded">
                Logout
              </NavLink>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

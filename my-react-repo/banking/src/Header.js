import React from "react";
import { Link } from "react-router-dom";

function Header({ isLoggedIn }) {
  return (
    <header className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-3">
        {/* Left Side - Logo / Home */}
        <div className="flex space-x-4">
          {!isLoggedIn ? (
            <>
              <Link
                to="/"
                className="px-3 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Home
              </Link>
              <Link
                to="/create-account"
                className="px-3 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Create Account
              </Link>
              <Link
                to="/login-account"
                className="px-3 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Login
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/"
                className="px-3 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Home
              </Link>
              <Link
                to="/bank-detail"
                className="px-3 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Bank Detail
              </Link>
              <Link
                to="/transfer"
                className="px-3 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Transfer
              </Link>
              <Link
                to="/transaction"
                className="px-3 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Transaction
              </Link>
              <Link
                to="/logout"
                className="px-3 py-2 rounded-md bg-red-500 hover:bg-red-600 transition"
              >
                Logout
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
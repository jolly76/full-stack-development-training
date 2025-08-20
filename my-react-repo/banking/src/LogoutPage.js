import React from "react";
import { useNavigate } from "react-router-dom";

function LogoutPage({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-red-100 to-red-300">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md text-center">
        <h3 className="text-2xl font-bold text-red-800 mb-6">
          Logout Your Bank Account
        </h3>
        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold transition"
        >
          Confirm
        </button>
      </div>
    </div>
  );
}

export default LogoutPage;
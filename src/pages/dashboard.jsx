import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (err) {
      console.error("Sign out error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="max-w-md w-full p-6 bg-gray-300 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        <p className="mb-6">
          Welcome, {auth.currentUser?.displayName || auth.currentUser?.email}
        </p>
        <button
          onClick={handleSignOut}
          className="px-4 py-2 bg-red-600 text-white rounded-4xl hover:bg-red-700"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Dashboard;

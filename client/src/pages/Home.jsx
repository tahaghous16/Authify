import React from "react";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

const Home = () => {
  const { currentUser } = useSelector((state) => state.user);
  const location = useLocation();

  // check if a message was passed via navigation state
  const message = location.state?.message;

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center px-4">
      {/* Welcome Card */}
      <div className="bg-gray-800 shadow-lg rounded-2xl p-8 max-w-md w-full text-center border border-gray-700">
        {message && (
          <p className="mb-4 text-green-400 font-semibold text-lg">{message}</p>
        )}
        <h1 className="text-3xl font-bold text-blue-400 mb-2">
          Welcome {currentUser ? currentUser.username : "Guest"} 👋
        </h1>
        <p className="text-gray-400">
          This is your Authify dashboard. You are securely logged in.
        </p>
      </div>
    </div>
  );
};

export default Home;

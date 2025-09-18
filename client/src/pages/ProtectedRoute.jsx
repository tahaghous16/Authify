import React from "react";

const ProtectedRoute = () => {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="bg-gray-800 shadow-lg rounded-2xl p-8 max-w-md w-full text-center border border-gray-700">
        <h1 className="text-3xl font-bold text-green-400 mb-4">
          ✅ Access Granted
        </h1>
        <p className="text-gray-300 mb-3">
          You have <span className="text-blue-400">successfully logged in</span>
          .
        </p>
        <p className="text-gray-400">
          Welcome to this{" "}
          <span className="text-green-400 font-semibold">protected page</span>.
          Enjoy secure access with{" "}
          <span className="text-blue-400">Authify</span> 🔐
        </p>
      </div>
    </div>
  );
};

export default ProtectedRoute;

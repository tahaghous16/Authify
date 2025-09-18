import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="bg-gray-800 shadow-lg rounded-2xl p-8 max-w-2xl w-full text-center border border-gray-700">
        <h1 className="text-3xl font-bold text-blue-400 mb-4">About Authify</h1>
        <p className="text-gray-300 mb-4">
          Authify is a secure and modern authentication system built with the{" "}
          <span className="text-blue-400 font-semibold">MERN stack</span>. It
          allows users to sign up or sign in using their email & password or
          through Google authentication.
        </p>
        <p className="text-gray-400 mb-4">
          Our system is designed with{" "}
          <span className="text-green-400">protected routes </span>
          to ensure only authenticated users can access private pages. With a
          sleek dark theme and a user-friendly experience, Authify makes
          authentication seamless and secure.
        </p>
        <p className="text-gray-400 italic">
          🔐 Your identity, secured with Authify.
        </p>
      </div>
    </div>
  );
};

export default About;

import React from "react";
import { useAuth } from "../AuthContext";

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
        <p className="text-lg font-medium text-gray-400">
          You are not logged in.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-4">
      <div className="bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl p-8 w-full max-w-sm text-center transform transition-all duration-300 hover:scale-[1.02]">
        {user.avatar || user.picture ? (
          <img
            src={user.avatar || user.picture}
            alt={user.fullName || "User"}
            className="w-24 h-24 rounded-full mx-auto mb-4 ring-4 ring-gray-700 shadow-md object-cover"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-4 flex items-center justify-center text-3xl font-bold shadow-lg">
            {user.fullName ? user.fullName[0] : "U"}
          </div>
        )}

        <h1 className="text-2xl font-bold tracking-wide mb-2">
          {user.fullName || "User"}
        </h1>
        <p className="text-gray-400 text-sm">Welcome back 👋</p>
      </div>
    </div>
  );
};

export default Profile;

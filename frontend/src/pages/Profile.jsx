import React, { useState } from "react";
import { useAuth } from "../AuthContext";
import { LogOut, Save, Clock, User, Mail } from "lucide-react";
import { toast } from "react-toastify";

const Profile = () => {
  const { user, logoutUser } = useAuth();

  const [studyHours, setStudyHours] = useState(9); 
  const [isSaving, setIsSaving] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-500">
        Loading profile...
      </div>
    );
  }

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      toast.success("Preferences updated successfully");
    }, 800);
  };

  const getInitial = (name) => {
    return name ? name.charAt(0).toUpperCase() : "U";
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12 font-sans">
      <div className="max-w-3xl mx-auto">
        
        {/* Page Title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Profile & Settings</h1>

        {/* Main Card Container */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          
          {/* 1. Header Section: Avatar & Basic Info */}
          <div className="p-8 border-b border-gray-100 flex items-center gap-6">
            <div className="flex-shrink-0">
              {user.avatar ? (
                <img
                  src={user.avatar|| user.image}
                  alt="Avatar"
                  className="w-20 h-20 rounded-full object-cover border border-gray-200"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-3xl font-bold border border-blue-100">
                  {getInitial(user.fullName)}
                </div>
              )}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{user.fullName || "User Name"}</h2>
           
            </div>
          </div>

          {/* 2. Body Section: Form Fields */}
          <div className="p-8 space-y-8">
            
            {/* Read-Only: Full Name */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <User className="w-4 h-4 text-gray-400" /> full Name
              </label>
              <div className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-600 cursor-not-allowed select-none">
                {user.fullName || "User Name"}
              </div>
            </div>

            {/* Read-Only: Email */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Mail className="w-4 h-4 text-gray-400" /> Email Address
              </label>
              <div className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-600 cursor-not-allowed select-none">
                {user.email || "user@example.com"}
              </div>
            </div>

            {/* Editable: Study Hours */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-900">
                  <Clock className="w-4 h-4 text-blue-600" /> Daily Study Hours
                </label>
                <span className="text-sm font-bold text-gray-900">
                  {studyHours} hours
                </span>
              </div>
              
              <input
                type="range"
                min="1"
                max="12"
                step="0.5"
                value={studyHours}
                onChange={(e) => setStudyHours(e.target.value)}
                className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <p className="text-xs text-gray-400 mt-3">
                This helps the AI generate more accurate study plans for you.
              </p>
            </div>

            {/* Save Button */}
            <div className="pt-2">
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSaving ? (
                  "Saving..."
                ) : (
                  <>
                    <Save className="w-4 h-4" /> Save Changes
                  </>
                )}
              </button>
            </div>

          </div>

          {/* 3. Footer Section: Logout */}
          <div className="bg-gray-50 p-6 border-t border-gray-100 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 text-sm">Sign out</h3>
              <p className="text-xs text-gray-500 mt-0.5">Sign out of your account on this device</p>
            </div>
            <button
              onClick={logoutUser}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 rounded-lg font-medium transition-colors text-sm shadow-sm"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
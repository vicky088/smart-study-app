import React, { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
// Importing icons
import { 
  FiGrid, FiFolder, FiCalendar, FiBookOpen, 
  FiChevronDown, FiPlus, FiArchive, FiCode,
  FiLogIn, FiUserPlus
} from "react-icons/fi";
import { HiBookOpen } from "react-icons/hi2"; 
import { FaUser, FaSignOutAlt } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // Mobile menu state
  const [isSemDropdownOpen, setIsSemDropdownOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  
  const semDropdownRef = useRef(null);
  const profileDropdownRef = useRef(null);
  const navigate = useNavigate();
  const { user, loading, logoutUser } = useAuth();

  // Links visible to everyone (or you can toggle these based on auth if needed)
  const navLinks = [
    { to: "/dashboard", label: "Dashboard", icon: <FiGrid /> },
    { to: "/subjects", label: "Subjects", icon: <FiFolder /> },
    { to: "/schedule", label: "Schedule", icon: <FiCalendar /> },
  ];

  // Navigation handlers
  const handleLinkClick = (to) => {
    navigate(to);
    window.scrollTo(0, 0);
    setIsOpen(false);
  };

  const handleLogoClick = () => handleLinkClick("/");
  const handleLogin = () => handleLinkClick("/login");
  const handleSignUp = () => handleLinkClick("/signup");

  const handleProfileClick = () => {
    navigate("/profile");
    setIsProfileDropdownOpen(false);
  };
  
  const handleLogout = () => {
    logoutUser();
    setIsProfileDropdownOpen(false);
    navigate("/login"); // Optional: Redirect after logout
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (semDropdownRef.current && !semDropdownRef.current.contains(event.target)) {
        setIsSemDropdownOpen(false);
      }
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Styles for the hamburger menu
  const genericBarStyle = {
    display: "block",
    width: "24px",
    height: "2px",
    margin: "5px auto",
    borderRadius: "2px",
    backgroundColor: "#374151",
    transition: "all 0.3s ease-in-out",
  };

  return (
    <>
      <nav className="w-full bg-white border-b border-gray-200 fixed top-0 left-0 z-50 h-16">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between h-full px-4 sm:px-6">
          
          {/* LEFT SECTION: Logo */}
          <div onClick={handleLogoClick} className="cursor-pointer flex items-center gap-3">
            <div className="bg-blue-600 p-1.5 rounded-md flex items-center justify-center">
              <HiBookOpen className="text-white text-xl" />
            </div>
            <span className="text-lg font-bold text-gray-900 tracking-tight">Smart Study AI</span>
          </div>

          {/* CENTER SECTION: Navigation Links */}
          <div className="hidden md:flex items-center gap-8 ml-8">
            {navLinks.map(({ to, label, icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2 text-sm font-medium transition-colors duration-200 ${
                    isActive 
                      ? "text-blue-600" 
                      : "text-gray-500 hover:text-gray-800"
                  }`
                }
              >
                <span className="text-lg">{icon}</span>
                {label}
              </NavLink>
            ))}
          </div>

          {/* RIGHT SECTION: Dynamic Auth Switching */}
          <div className="flex items-center gap-3 ml-auto">
            
            {!loading ? (
              <>
                {user ? (
                  /* ================= LOGGED IN STATE ================= */
                  <>
                    {/* 1. DSA Button */}
                    <button 
                      onClick={() => navigate('/dsa')}
                      className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-sm font-medium transition-colors"
                    >
                      <FiCode className="text-gray-500" /> DSA
                    </button>

                    {/* 2. Study Button */}
                    <button 
                      onClick={() => navigate('/study')}
                      className="hidden md:flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full text-sm font-medium shadow-sm transition-colors"
                    >
                      <FiBookOpen /> Study
                    </button>

                    {/* 3. Semester Dropdown */}
                    <div className="relative hidden md:block" ref={semDropdownRef}>
                      <button
                        onClick={() => setIsSemDropdownOpen(!isSemDropdownOpen)}
                        className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 hover:bg-gray-50 rounded-md text-sm font-medium text-gray-700 transition-colors"
                      >
                        7 sem <FiChevronDown className={`transition-transform ${isSemDropdownOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {isSemDropdownOpen && (
                        <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-50 animate-fade-in text-sm">
                          <div className="px-2 py-1">
                            <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-50 text-gray-700">
                              <div className="font-medium">Placement Sprint 2026</div>
                              <div className="text-xs text-gray-400">2026-03-01 — 2026-06-30</div>
                            </button>
                            <button className="w-full text-left px-3 py-2 mt-1 rounded-md bg-green-500 text-white shadow-sm">
                              <div className="font-medium">7 sem</div>
                              <div className="text-xs text-green-100">2026-04-03 — 2027-11-02</div>
                            </button>
                          </div>
                          <div className="h-px bg-gray-100 my-1 mx-2"></div>
                          <button className="w-full flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50">
                            <FiPlus /> Create Semester
                          </button>
                        </div>
                      )}
                    </div>

                    {/* 4. User Profile Dropdown */}
                    <div className="relative ml-2" ref={profileDropdownRef}>
                      <button
                        onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                        className="w-9 h-9 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm border border-blue-100 hover:bg-blue-100 transition-colors"
                      >
                        {user.avatar ? (
                          <img src={user.avatar} alt="Avatar" className="w-full h-full rounded-full object-cover" />
                        ) : (
                          user.name ? user.name.charAt(0).toUpperCase() : "A"
                        )}
                      </button>

                      {isProfileDropdownOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-50">
                          <button onClick={handleProfileClick} className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            <FaUser className="mr-2" /> Profile
                          </button>
                          <button onClick={handleLogout} className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                            <FaSignOutAlt className="mr-2" /> Logout
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  /* ================= LOGGED OUT STATE ================= */
                  <div className="hidden md:flex items-center gap-3">
                    <button 
                      onClick={handleLogin}
                      className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      Log In
                    </button>
                    <button 
                      onClick={handleSignUp}
                      className="px-5 py-2 text-sm font-medium bg-blue-600 text-white rounded-full hover:bg-blue-700 shadow-sm transition-colors"
                    >
                      Sign Up
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-sm text-gray-400">Loading...</div>
            )}

            {/* Mobile Menu Toggle */}
            <div className="md:hidden ml-2 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
              <span style={{ ...genericBarStyle, transform: isOpen ? "translateY(7px) rotate(45deg)" : "none" }}></span>
              <span style={{ ...genericBarStyle, opacity: isOpen ? 0 : 1 }}></span>
              <span style={{ ...genericBarStyle, transform: isOpen ? "translateY(-7px) rotate(-45deg)" : "none" }}></span>
            </div>
          </div>
        </div>

        {/* MOBILE MENU CONTENT */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-6 shadow-lg">
            <div className="flex flex-col space-y-1 mt-2">
              {navLinks.map(({ to, label, icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => handleLinkClick(to)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-3 rounded-lg text-base font-medium ${
                      isActive ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:bg-gray-50"
                    }`
                  }
                >
                  {icon} {label}
                </NavLink>
              ))}
              
              <div className="h-px bg-gray-100 my-2"></div>
              
              {/* Dynamic Mobile Actions */}
              {user ? (
                <>
                  <button onClick={() => navigate('/dsa')} className="flex items-center gap-3 px-3 py-3 text-gray-600 font-medium">
                    <FiCode /> DSA Practice
                  </button>
                  <button onClick={() => navigate('/study')} className="flex items-center gap-3 px-3 py-3 text-blue-600 font-medium">
                    <FiBookOpen /> Study Mode
                  </button>
                  <div className="h-px bg-gray-100 my-2"></div>
                  <button onClick={handleProfileClick} className="flex items-center gap-3 px-3 py-3 text-gray-600 font-medium">
                    <FaUser /> Profile
                  </button>
                  <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-3 text-red-600 font-medium">
                    <FaSignOutAlt /> Logout
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-3 mt-2">
                   <button 
                      onClick={handleLogin}
                      className="w-full py-3 rounded-lg border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 flex items-center justify-center gap-2"
                    >
                      <FiLogIn /> Log In
                   </button>
                   <button 
                      onClick={handleSignUp}
                      className="w-full py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 flex items-center justify-center gap-2"
                   >
                      <FiUserPlus /> Sign Up
                   </button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
      {/* Spacer to push content down below fixed navbar */}
      <div className="h-16"></div> 
    </>
  );
};

export default Navbar;
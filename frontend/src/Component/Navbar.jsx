// src/components/Navbar.jsx
import React, { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

import {
  FiGrid,
  FiFolder,
  FiCalendar,
  FiChevronDown,
  FiPlus,
  FiArchive,
  FiLogIn,
  FiUserPlus,
} from "react-icons/fi";
import { HiBookOpen } from "react-icons/hi2";
import { FaUser, FaSignOutAlt } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSemDropdownOpen, setIsSemDropdownOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const semDropdownRef = useRef(null);
  const profileDropdownRef = useRef(null);
  const navigate = useNavigate();
  const { user, loading, logoutUser } = useAuth();

  const navLinks = [
    { to: "/dashboard", label: "Dashboard", icon: <FiGrid /> },
    { to: "/subjects", label: "Subjects", icon: <FiFolder /> },
    { to: "/schedule", label: "Schedule", icon: <FiCalendar /> },
  ];

  // generic hamburger lines style
  const genericBarStyle = {
    display: "block",
    width: "24px",
    height: "2px",
    margin: "5px auto",
    borderRadius: "2px",
    backgroundColor: "#374151",
    transition: "all 0.25s ease-in-out",
  };

  // click handlers
  const handleLinkClick = (to) => {
    navigate(to);
    window.scrollTo(0, 0);
    setIsOpen(false);
  };

  const handleLogoClick = () => {
    const target = user ? "/dashboard" : "/";
    navigate(target);
    window.scrollTo(0, 0);
    setIsOpen(false);
  };

  const handleLogin = () => handleLinkClick("/login");
  const handleSignUp = () => handleLinkClick("/signup");

  const handleProfileClick = () => {
    navigate("/profile");
    setIsProfileDropdownOpen(false);
  };

  const handleLogout = async () => {
    await logoutUser();
    setIsProfileDropdownOpen(false);
    navigate("/login");
  };

  // close dropdowns when clicking outside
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

  return (
    <>
      <nav className="w-full bg-white border-b border-gray-100 fixed top-0 left-0 z-50 h-16 shadow-sm">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between h-full px-4 sm:px-6 relative">
          {/* LEFT: Logo */}
          <div
            onClick={handleLogoClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleLogoClick()}
            className="cursor-pointer flex items-center gap-2.5 z-20 select-none"
            aria-label="Smart Study AI - Home"
            style={{ WebkitTapHighlightColor: "transparent" }}
          >
            <div className="bg-blue-600 p-1.5 rounded-lg flex items-center justify-center shadow-sm">
              <HiBookOpen className="text-white text-lg" />
            </div>
            <span className="text-lg font-bold text-gray-900 tracking-tight">Smart Study AI</span>
          </div>

          {/* CENTER: Nav links (desktop) */}
          <div className="hidden md:flex items-center gap-2 absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto">
            {navLinks.map(({ to, label, icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `cursor-pointer flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-300
                   ${isActive ? "bg-emerald-400 text-white shadow-md" : "text-gray-600 hover:bg-emerald-400 hover:text-white hover:shadow-md"}`
                }
                onMouseDown={(e) => e.preventDefault()} // improve click responsiveness in some browsers
              >
                <span className="text-lg">{icon}</span>
                <span>{label}</span>
              </NavLink>
            ))}
          </div>

          {/* RIGHT: Semester + Profile / Auth */}
          <div className="flex items-center gap-3 ml-auto z-20">
            {!loading ? (
              <>
                {user ? (
                  <>
                    {/* Semester dropdown */}
                    <div className="relative hidden md:block" ref={semDropdownRef}>
                      <button
                        onClick={() => setIsSemDropdownOpen((s) => !s)}
                        aria-expanded={isSemDropdownOpen}
                        aria-haspopup="listbox"
                        className={`cursor-pointer flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-md text-sm font-medium transition-all duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-300
                          ${isSemDropdownOpen ? "bg-emerald-500 text-white" : "bg-white text-gray-700 hover:bg-emerald-500 hover:text-white hover:border-emerald-500"}`}
                        type="button"
                      >
                        <span className="font-medium">7 sem</span>
                        <FiChevronDown className={`transition-transform duration-200 ${isSemDropdownOpen ? "rotate-180" : ""}`} />
                      </button>

                      {isSemDropdownOpen && (
                        <div
                          className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-fade-in pointer-events-auto"
                          role="menu"
                        >
                          <div className="px-2">
                            <button
                              className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-gray-50 mb-1 transition-colors group focus:outline-none"
                              onClick={() => {
                                /* future: handle semester selection */
                                setIsSemDropdownOpen(false);
                              }}
                            >
                              <div className="font-semibold text-gray-800 group-hover:text-gray-900">Placement Sprint Mar-Jun 2026</div>
                              <div className="text-xs text-gray-500 mt-0.5">2026-03-01 — 2026-06-30</div>
                            </button>

                            <button
                              className="w-full text-left px-3 py-2.5 rounded-lg bg-emerald-500 text-white shadow-md focus:outline-none"
                              onClick={() => {
                                setIsSemDropdownOpen(false);
                              }}
                            >
                              <div className="font-semibold">7 sem</div>
                              <div className="text-xs text-green-100 mt-0.5">2026-04-03 — 2027-11-02</div>
                            </button>
                          </div>

                          <div className="h-px bg-gray-100 my-2 mx-2"></div>

                          <div className="px-2">
                            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                              <FiPlus className="text-gray-400" /> Create Semester
                            </button>
                            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                              <FiArchive className="text-gray-400" /> Archived Semesters
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Profile dropdown */}
                    <div className="relative ml-1" ref={profileDropdownRef}>
                      <button
                        onClick={() => setIsProfileDropdownOpen((s) => !s)}
                        aria-expanded={isProfileDropdownOpen}
                        className="cursor-pointer w-9 h-9 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm border border-blue-100 hover:bg-blue-100 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                        type="button"
                      >
                        {user.avatar ? (
                          <img src={user.avatar} alt="Avatar" className="w-full h-full rounded-full object-cover" />
                        ) : (
                          user.name ? user.name.charAt(0).toUpperCase() : "A"
                        )}
                      </button>

                      {isProfileDropdownOpen && (
                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 pointer-events-auto">
                          <div className="px-4 py-2 border-b border-gray-50 mb-1">
                            <p className="text-sm font-semibold text-gray-900">{user.name || "User"}</p>
                            <p className="text-xs text-gray-500 truncate">{user.email}</p>
                          </div>
                          <button onClick={handleProfileClick} className="flex items-center w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                            <FaUser className="mr-2 text-gray-400" /> Profile
                          </button>
                          <button onClick={handleLogout} className="flex items-center w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                            <FaSignOutAlt className="mr-2" /> Logout
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="hidden md:flex items-center gap-3">
                    <button onClick={handleLogin} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors cursor-pointer">
                      Log In
                    </button>
                    <button onClick={handleSignUp} className="px-5 py-2 text-sm font-medium bg-blue-600 text-white rounded-full hover:bg-blue-700 shadow-sm transition-colors cursor-pointer">
                      Sign Up
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-sm text-gray-400">Loading...</div>
            )}

            {/* Mobile menu toggle */}
            <div className="md:hidden ml-2 cursor-pointer p-1" onClick={() => setIsOpen((s) => !s)} role="button" aria-label="Toggle menu">
              <span style={{ ...genericBarStyle, transform: isOpen ? "translateY(7px) rotate(45deg)" : "none" }}></span>
              <span style={{ ...genericBarStyle, opacity: isOpen ? 0 : 1 }}></span>
              <span style={{ ...genericBarStyle, transform: isOpen ? "translateY(-7px) rotate(-45deg)" : "none" }}></span>
            </div>
          </div>
        </div>

        {/* Mobile menu content */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-6 shadow-lg animate-fade-in-down">
            <div className="flex flex-col space-y-1 mt-2">
              {navLinks.map(({ to, label, icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => handleLinkClick(to)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-3 rounded-lg text-base font-medium transition-colors ${isActive ? "bg-emerald-500 text-white shadow-md" : "text-gray-600 hover:bg-emerald-50 hover:text-emerald-400"} cursor-pointer`
                  }
                >
                  {icon} {label}
                </NavLink>
              ))}

              <div className="h-px bg-gray-100 my-2"></div>

              {user ? (
                <>
                  <button onClick={handleProfileClick} className="flex items-center gap-3 px-3 py-3 text-gray-600 font-medium hover:bg-gray-50 rounded-lg cursor-pointer">
                    <FaUser /> Profile
                  </button>
                  <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-3 text-red-600 font-medium hover:bg-red-50 rounded-lg cursor-pointer">
                    <FaSignOutAlt /> Logout
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-3 mt-2">
                  <button onClick={handleLogin} className="w-full py-3 rounded-lg border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 flex items-center justify-center gap-2 cursor-pointer">
                    <FiLogIn /> Log In
                  </button>
                  <button onClick={handleSignUp} className="w-full py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 flex items-center justify-center gap-2 cursor-pointer">
                    <FiUserPlus /> Sign Up
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* spacer so page content isn't hidden behind fixed navbar */}
      <div className="h-16" />
    </>
  );
};

export default Navbar;

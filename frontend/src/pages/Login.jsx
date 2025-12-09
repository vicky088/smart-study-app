import React, { useState } from "react";
import styled from "styled-components";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { auth, googleProvider } from "../Component/Firebase";
import { signInWithPopup } from "firebase/auth";
import { useAuth } from "../AuthContext"; // Add this import

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" }); // Renamed from 'user' to avoid confusion
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useAuth(); // Get setUser from context

  const API_BASE_URL = "http://localhost:3004/api/v1";

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("Please provide both email and password");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        `${API_BASE_URL}/user/login`,
        {
          email: formData.email,
          password: formData.password,
        },
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.success) {
        toast.success("Login successful!");
        const loginUser = response.data.user; // Consistent key (adjust if backend uses 'message')
        setUser(loginUser); // Update context immediately for UI reactivity
        localStorage.setItem("user", JSON.stringify(loginUser)); // Fallback persistence
        navigate("/");
      }
    } catch (error) {
      console.error("Login error:", error);
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else if (error.response?.status === 401) {
        toast.error("Invalid email or password");
      } else {
        toast.error("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const idToken = await result.user.getIdToken();

      const response = await axios.post(
        `${API_BASE_URL}/user/google-login`,
        { token: idToken },
        { withCredentials: true }
      );

      if (response.data.success) {
        toast.success("Google login successful!");
        const googleUser = response.data.user; // Consistent key (adjust if backend uses 'message')
        setUser(googleUser); // Update context immediately for UI reactivity
        localStorage.setItem("user", JSON.stringify(googleUser)); // Fallback persistence
        navigate("/");
      }
    } catch (error) {
      console.error("Google login failed:", error);
      toast.error(`Google login failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <StyledWrapper>
      <div className="login-box">
        <div className="header">
          <h1>WELCOME TO DEVDUELS</h1>
          <p className="tagline">Unleash Your Skills. Challenge the World.</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="user-box">
            <input
              required
              name="email"
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value.trim() })
              }
              disabled={loading}
            />
            <label>Email</label>
          </div>

          <div className="user-box">
            <input
              required
              name="password"
              type="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              disabled={loading}
            />
            <label>Password</label>
          </div>

          <div className="button-group">
            <button
              type="submit"
              className="submit-button"
              disabled={loading || !formData.email || !formData.password}
            >
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              {loading ? "Logging in..." : "Login"}
            </button>
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="google-login-btn"
            disabled={loading}
          >
            Login with Google
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-400">
          New Here?{" "}
          <a href="/signup" className="a2">
            Signup
          </a>
          <a href="/forgetPassword" className="a2 ml-9">
            Forget Password
          </a>
        </p>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  min-height: 100vh;
  background: url("https://images.unsplash.com/photo-1612831668413-7b8d25154f2b?auto=format&fit=crop&w=1950&q=80")
    no-repeat center center/cover;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.6);
    z-index: 0;
  }

  .login-box {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 900px;
    padding: 40px;
    transform: translate(-50%, -55%);
    background: rgba(0, 0, 0, 0.9);
    box-shadow: 0 15px 25px rgba(0, 0, 0, 0.6);
    border-radius: 10px;
    z-index: 2;
  }

  .header {
    text-align: center;
    margin-bottom: 30px;
  }

  .header h1 {
    font-size: 2.5rem;
    color: #fff;
    font-weight: bold;
    letter-spacing: 1.5px;
  }

  .tagline {
    color: #f4f4f4;
    font-size: 1.2rem;
    margin-top: 10px;
  }

  .user-box {
    position: relative;
  }

  .user-box input {
    width: 100%;
    padding: 10px 0;
    font-size: 16px;
    color: #fff;
    margin-bottom: 30px;
    border: none;
    border-bottom: 1px solid #fff;
    outline: none;
    background: transparent;
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  .user-box label {
    position: absolute;
    top: 0;
    left: 0;
    padding: 10px 0;
    font-size: 16px;
    color: #fff;
    pointer-events: none;
    transition: 0.5s;
  }

  .user-box input:focus ~ label,
  .user-box input:valid ~ label {
    top: -20px;
    left: 0;
    color: #fff;
    font-size: 12px;
  }

  .submit-button {
    position: relative;
    display: block;
    width: 100%;
    padding: 12px 24px;
    font-weight: bold;
    color: #fff;
    font-size: 16px;
    text-transform: uppercase;
    overflow: hidden;
    transition: 0.5s;
    margin-top: 20px;
    letter-spacing: 3px;
    background: transparent;
    border: 1px solid white;
    cursor: pointer;
    
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  .submit-button span {
    position: absolute;
    display: block;
  }

  .submit-button span:nth-child(1) {
    top: 0;
    left: -100%;
    width: 100%;
    height: 2px;
    background: linear-gradient(90deg, transparent, #fff);
    animation: btn-anim1 1.5s linear infinite;
  }
  
  .submit-button span:nth-child(2) {
    top: -100%;
    right: 0;
    height: 100%;
    width: 2px;
    background: linear-gradient(180deg, transparent, #fff);
    animation: btn-anim2 1.5s linear infinite;
    animation-delay: 0.25s;
  }
  
  .submit-button span:nth-child(3) {
    bottom: 0;
    left: 100%;
    width: 100%;
    height: 2px;
    background: linear-gradient(270deg, transparent, #fff);
    animation: btn-anim3 1.5s linear infinite;
    animation-delay: 0.5s;
  }
  
  .submit-button span:nth-child(4) {
    top: 100%;
    left: 0;
    height: 100%;
    width: 2px;
    background: linear-gradient(180deg, transparent, #fff);
    animation: btn-anim4 1.5s linear infinite;
    animation-delay: 0.75s;
  }

  @keyframes btn-anim1 {
    100% { left: 100%; }
  }
  
  @keyframes btn-anim2 {
    100% { top: 100%; }
  }
  
  @keyframes btn-anim3 {
    100% { left: -100%; }
  }
  
  @keyframes btn-anim4 {
    100% { top: -100%; }
  }

  .google-login-btn {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 15px 30px;
    margin-top: 20px;
    width: 100%;
    background-color: #4285f4;
    border: none;
    color: #fff;
    font-size: 16px;
    cursor: pointer;
    text-align: center;
    border-radius: 5px;
    transition: background-color 0.3s;
    
    &:hover:not(:disabled) {
      background-color: #357ae8;
    }
    
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  .mt-4 {
    margin-top: 1.5rem;
  }

  .text-center {
    text-align: center;
  }

  .text-sm {
    font-size: 0.875rem;
  }

  .text-gray-400 {
    color: #9ca3af;
  }

  .a2 {
    color: #4285f4;
    text-decoration: none;
    margin-left: 0.5rem;
    
    &:hover {
      text-decoration: underline;
    }
  }

  .ml-9 {
    margin-left: 2.25rem;
  }
`;

export default Login;
import React, { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { auth, googleProvider } from "../Component/Firebase";
import { signInWithPopup } from "firebase/auth";
import { useAuth } from "../AuthContext";
import { HiBookOpen } from "react-icons/hi2";
import { FcGoogle } from "react-icons/fc";
import { Loader2 } from "lucide-react";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useAuth();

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
        { email: formData.email, password: formData.password },
        { withCredentials: true, headers: { "Content-Type": "application/json" } }
      );

      if (response.data.success) {
        toast.success("Login successful!");
        const loginUser = response.data.user;
        setUser(loginUser);
        localStorage.setItem("user", JSON.stringify(loginUser));
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("Login error:", error);
      const msg = error.response?.data?.message || "Login failed. Please try again.";
      toast.error(msg);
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
        const googleUser = response.data.user;
        setUser(googleUser);
        localStorage.setItem("user", JSON.stringify(googleUser));
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("Google login failed:", error);
      toast.error(`Google login failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-4 font-sans text-gray-900 relative overflow-hidden">
      
    
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-[20%] right-[5%] w-[30%] h-[30%] bg-emerald-200/30 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-gray-100 p-8 z-10 relative">
        
     
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-600 rounded-xl shadow-lg shadow-blue-200 mb-4">
            <HiBookOpen className="text-white text-2xl" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Welcome Back</h1>
          <p className="text-sm text-gray-500 mt-2">Log in to your Smart Study AI account</p>
        </div>

      
        <form onSubmit={handleLogin} className="space-y-5">
          
         
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700 ml-1">Email Address</label>
            <input
              required
              type="email"
              name="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value.trim() })}
              disabled={loading}
              className="w-full px-4 py-3 text-base border-2 border-gray-900 rounded-lg shadow-[2.5px_3px_0px_#000] focus:shadow-[5.5px_7px_0px_#000] focus:translate-y-[-2px] outline-none transition-all duration-200 placeholder:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed bg-white"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center ml-1">
              <label className="text-sm font-semibold text-gray-700">Password</label>
              <Link to="/forgetPassword" className="text-xs font-medium text-blue-600 hover:text-blue-800 hover:underline">
                Forgot Password?
              </Link>
            </div>
            <input
              required
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              disabled={loading}
              className="w-full px-4 py-3 text-base border-2 border-gray-900 rounded-lg shadow-[2.5px_3px_0px_#000] focus:shadow-[5.5px_7px_0px_#000] focus:translate-y-[-2px] outline-none transition-all duration-200 placeholder:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed bg-white"
            />
          </div>

         
          <button
            type="submit"
            disabled={loading || !formData.email || !formData.password}
            className="w-full py-3.5 bg-gray-900 text-white font-bold rounded-lg shadow-[2.5px_3px_0px_#00000040] hover:shadow-[4px_5px_0px_#00000040] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Logging in...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or continue with</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 border-2 border-gray-200 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FcGoogle className="text-xl" />
          <span>Google</span>
        </button>

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <Link to="/signup" className="font-semibold text-blue-600 hover:text-blue-800 hover:underline">
            Sign up 
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
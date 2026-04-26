import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import 'react-phone-number-input/style.css';
import PhoneInput from "react-phone-number-input";
import NProgress from "nprogress";
import 'nprogress/nprogress.css';
import 'react-toastify/dist/ReactToastify.css';
import axios from "axios";
import { HiBookOpen } from "react-icons/hi2";
import { Loader2 } from "lucide-react";


const customPhoneStyles = `
  .PhoneInput {
    display: flex;
    align-items: center;
    width: 100%;
    padding: 0.75rem 1rem;
    border: 2px solid #111827; /* gray-900 */
    border-radius: 0.5rem;
    background-color: white;
    box-shadow: 2.5px 3px 0px #000;
    transition: all 200ms;
  }
  .PhoneInput:focus-within {
    box-shadow: 5.5px 7px 0px #000;
    transform: translateY(-2px);
  }
  .PhoneInputInput {
    border: none;
    outline: none;
    background: transparent;
    font-size: 1rem;
    color: #111827;
    height: 100%;
  }
  .PhoneInputCountrySelect {
    background: white;
    color: #111827;
    border: none;
    margin-right: 10px;
  }
`;

const SignUp = () => {
  const [showModal, setShowModal] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  const [user, setUser] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmationpassword: "",
    phone: "",
  });

  const navigate = useNavigate();
  const API_BASE_URL = "http://localhost:3004/api/v1";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhoneChange = (phone) => {
    setUser((prev) => ({ ...prev, phone }));
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    const { fullName, email, password, confirmationpassword, phone } = user;

    if (!fullName || !email || !password || !confirmationpassword) {
      toast.error("Please fill all required fields.");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmationpassword) {
      toast.error("Passwords do not match.");
      return;
    }

    if (!agreed) {
      toast.error("You must agree to the Terms and Conditions.");
      return;
    }

    setLoading(true);
    NProgress.start();

    try {
      const response = await axios.post(
        `${API_BASE_URL}/user/signup`,
        { fullName, email, password, confirmationpassword, phone: phone || null }, 
        { withCredentials: true, headers: { "Content-Type": "application/json" } }
      );

      if (response.data.success) {
        toast.success("Account created successfully! Please login.");
        setUser({ fullName: "", email: "", password: "", confirmationpassword: "", phone: "" });
        setAgreed(false);
        navigate("/dashboard");
      }
    } catch (error) {
      const message = error.response?.data?.message || "Signup failed. Please try again.";
      toast.error(message);
      console.error("Signup error:", error);
    } finally {
      NProgress.done();
      setLoading(false);
    }
  };

  return (
    <>
      <style>{customPhoneStyles}</style>
      
      <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-4 font-sans text-gray-900 relative overflow-hidden">
        

        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-200/30 rounded-full blur-3xl"></div>
          <div className="absolute top-[20%] right-[5%] w-[30%] h-[30%] bg-emerald-200/30 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-3xl w-full bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-12 z-10 relative">
          
      
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-600 rounded-xl shadow-lg shadow-blue-200 mb-4">
              <HiBookOpen className="text-white text-2xl" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Create Your Account</h1>
            <p className="text-sm text-gray-500 mt-2">Join Smart Study AI and start learning smarter</p>
          </div>

          <form onSubmit={handleSignUp} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700 ml-1">Full Name</label>
                <input
                  required
                  name="fullName"
                  type="text"
                  placeholder="John Doe"
                  value={user.fullName}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full px-4 py-3 text-base border-2 border-gray-900 rounded-lg shadow-[2.5px_3px_0px_#000] focus:shadow-[5.5px_7px_0px_#000] focus:translate-y-[-2px] outline-none transition-all duration-200 placeholder:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed bg-white"
                />
              </div>

         
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700 ml-1">Email Address</label>
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  value={user.email}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full px-4 py-3 text-base border-2 border-gray-900 rounded-lg shadow-[2.5px_3px_0px_#000] focus:shadow-[5.5px_7px_0px_#000] focus:translate-y-[-2px] outline-none transition-all duration-200 placeholder:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed bg-white"
                />
              </div>

            
              <div className="space-y-1 md:col-span-2">
                <label className="text-sm font-semibold text-gray-700 ml-1">Phone Number</label>
                <div className="relative">
                  <PhoneInput
                    international
                    defaultCountry="IN"
                    value={user.phone}
                    onChange={handlePhoneChange}
                    disabled={loading}
                    className="custom-phone-input" 
                  />
                </div>
              </div>

  
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700 ml-1">Password</label>
                <input
                  required
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={user.password}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full px-4 py-3 text-base border-2 border-gray-900 rounded-lg shadow-[2.5px_3px_0px_#000] focus:shadow-[5.5px_7px_0px_#000] focus:translate-y-[-2px] outline-none transition-all duration-200 placeholder:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed bg-white"
                />
              </div>

 
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700 ml-1">Confirm Password</label>
                <input
                  required
                  name="confirmationpassword"
                  type="password"
                  placeholder="••••••••"
                  value={user.confirmationpassword}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full px-4 py-3 text-base border-2 border-gray-900 rounded-lg shadow-[2.5px_3px_0px_#000] focus:shadow-[5.5px_7px_0px_#000] focus:translate-y-[-2px] outline-none transition-all duration-200 placeholder:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed bg-white"
                />
              </div>
            </div>

       
            <div className="flex items-center gap-3 py-2">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  disabled={loading}
                  className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border-2 border-gray-900 shadow-[2px_2px_0px_#000] transition-all checked:bg-blue-600 checked:border-blue-600 focus:outline-none disabled:opacity-50"
                />
                <svg
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 transition-opacity text-white w-3.5 h-3.5"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <label htmlFor="terms" className="text-sm text-gray-600 cursor-pointer select-none">
                I agree to the{" "}
                <span className="text-blue-600 font-semibold hover:underline" onClick={(e) => { e.preventDefault(); setShowModal(true); }}>
                  Terms and Conditions
                </span>
              </label>
            </div>


            <button
              type="submit"
              disabled={!agreed || loading}
              className="w-full py-4 bg-gray-900 text-white font-bold text-lg rounded-lg shadow-[2.5px_3px_0px_#00000040] hover:shadow-[4px_5px_0px_#00000040] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> Creating Account...
                </>
              ) : (
                "Sign Up"
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-800 hover:underline">
              Log in
            </Link>
          </p>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setShowModal(false)}>
            <div className="bg-white border-2 border-gray-900 rounded-xl shadow-[8px_8px_0px_#000] p-8 max-w-lg w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Terms and Conditions</h2>
              <ul className="space-y-3 text-gray-600 list-disc pl-5">
                <li><strong>User Responsibilities:</strong> You must provide accurate, complete, and updated registration information.</li>
                <li><strong>Privacy & Data:</strong> We securely store your information and do not share or sell data without your consent.</li>
                <li><strong>Account Security:</strong> You are responsible for maintaining the confidentiality of your account.</li>
                <li><strong>Content Usage:</strong> You agree not to use our services for illegal activities or spam.</li>
              </ul>
              <button 
                className="mt-6 w-full py-2.5 bg-blue-600 text-white font-bold rounded-lg border-2 border-gray-900 shadow-[2px_3px_0px_#000] hover:translate-y-[-2px] hover:shadow-[4px_5px_0px_#000] active:translate-y-0 active:shadow-none transition-all"
                onClick={() => setShowModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default SignUp;
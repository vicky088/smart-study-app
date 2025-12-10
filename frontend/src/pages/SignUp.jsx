import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import 'react-phone-number-input/style.css';
import PhoneInput from "react-phone-number-input";
import NProgress from "nprogress";
import 'nprogress/nprogress.css';
import 'react-toastify/dist/ReactToastify.css';
import axios from "axios";
import styled, { createGlobalStyle } from "styled-components";


const PhoneInputGlobalStyles = createGlobalStyle`
  .PhoneInputCountrySelect {
    background-color: #1a1a1a !important;
    color: white !important;
    border: 1px solid #444 !important;
    box-shadow: none !important;
    border-radius: 4px;
    padding: 5px;
  }

  .PhoneInputCountrySelect option {
    background: #1a1a1a !important;
    color: white !important;
  }
`;

const SignUp = () => {
  const [isPhoneFocused, setIsPhoneFocused] = useState(false);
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
      <PhoneInputGlobalStyles />
      <StyledWrapper>
        <div className="login-box">
          <div className="header">
            <h1>CREATE YOUR ACCOUNT</h1>
            <p className="tagline">Join AlgoOptimizers Today</p>
          </div>

          <form onSubmit={handleSignUp}>
            {/* Form Inputs */}
            <div className="user-box">
              <input required name="fullName" type="text" value={user.fullName} onChange={handleChange} disabled={loading} />
              <label>Full Name</label>
            </div>
            <div className="user-box">
              <input required name="email" type="email" value={user.email} onChange={handleChange} disabled={loading} />
              <label>Email</label>
            </div>
            <div className="user-box phone-wrapper">
              <PhoneInput
                international
                defaultCountry="IN"
                value={user.phone}
                onChange={handlePhoneChange}
                onFocus={() => setIsPhoneFocused(true)}
                onBlur={() => setIsPhoneFocused(false)}
                disabled={loading}
              />
              <label className={user.phone || isPhoneFocused ? "active" : ""}>Phone</label>
            </div>
            <div className="user-box">
              <input required name="password" type="password" value={user.password} onChange={handleChange} disabled={loading} />
              <label>Password</label>
            </div>
            <div className="user-box">
              <input required name="confirmationpassword" type="password" value={user.confirmationpassword} onChange={handleChange} disabled={loading} />
              <label>Confirm Password</label>
            </div>

            {/* Terms Checkbox */}
            <div className="terms-wrapper">
              <label className="container">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} disabled={loading} />
                <span className="checkmark" />
              </label>
              <span className="terms-label">
                I agree to the{" "}
                <span className="terms-link" onClick={() => setShowModal(true)}>
                  Terms and Conditions
                </span>
              </span>
            </div>

            {/* Submit Button */}
            <button type="submit" className="submit-button" disabled={!agreed || loading}>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
          </form>

          <p className="login-link-text">
            Already have an account?{" "}
            <a href="/login" className="a2">Login</a>
          </p>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>Terms and Conditions</h2>
              <ul className="terms-list">
                <li><strong>User Responsibilities:</strong> You must provide accurate, complete, and updated registration information.</li>
                <li><strong>Privacy & Data:</strong> We securely store your information and do not share or sell data without your consent.</li>
                <li><strong>Account Security:</strong> You are responsible for maintaining the confidentiality of your account.</li>
                <li><strong>Content Usage:</strong> You agree not to use our services for illegal activities or spam.</li>
              </ul>
              <button className="close-modal" onClick={() => setShowModal(false)}>Close</button>
            </div>
          </div>
        )}
      </StyledWrapper>
    </>
  );
};

const StyledWrapper = styled.div`
  min-height: 100vh;
  background: #000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;

  .login-box {
    position: relative;
    width: 90%;
    max-width: 800px; /* Increased width for a wider form */
    padding: 40px;
    background: rgba(10, 10, 10, 0.85);
    box-sizing: border-box;
    box-shadow: 0 15px 25px rgba(0, 0, 0, 0.6);
    border-radius: 10px;
    border: 1px solid #333;
  }
  
  .header {
    text-align: center;
    margin-bottom: 40px;
  }

  .header h1 {
    font-size: 2.2rem;
    color: #fff;
    font-weight: bold;
    letter-spacing: 1px;
    margin: 0;
  }

  .tagline {
    color: #bbb;
    font-size: 1.1rem;
    margin-top: 10px;
  }

  .user-box {
    position: relative;
    margin-bottom: 30px;
  }

  .user-box input, .PhoneInputInput {
    width: 100%;
    padding: 10px 0;
    font-size: 16px;
    color: #fff;
    border: none;
    border-bottom: 1px solid #fff;
    outline: none;
    background: transparent;
  }
  
  .user-box input:disabled, .PhoneInputInput:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .user-box label {
    position: absolute;
    top: 0;
    left: 0;
    padding: 10px 0;
    font-size: 16px;
    color: #888;
    pointer-events: none;
    transition: 0.5s;
  }

  .user-box input:focus ~ label,
  .user-box input:valid ~ label {
    top: -20px;
    left: 0;
    color: #4285f4;
    font-size: 12px;
  }
  
  .phone-wrapper {
    /* The PhoneInput library manages its own label state */
  }
  
  .phone-wrapper .PhoneInput {
    display: flex;
    align-items: center;
  }

  .phone-wrapper .PhoneInputInput {
    /* The input itself is styled with the general input styles */
    flex-grow: 1;
    margin-left: 10px;
  }

  .phone-wrapper label {
    /* This label is for our custom animation */
    top: -20px;
    font-size: 12px;
    color: #4285f4;
  }

  .phone-wrapper label:not(.active) {
    top: 10px;
    font-size: 16px;
    color: #888;
  }

  .terms-wrapper {
    display: flex;
    align-items: center;
    margin: 20px 0 30px 0;
    gap: 12px;
  }
  .container {
    display: block; position: relative; cursor: pointer;
    font-size: 16px; width: 20px; height: 20px;
  }
  .container input {
    position: absolute; opacity: 0; cursor: pointer; height: 0; width: 0;
  }
  .checkmark {
    position: absolute; top: 0; left: 0; height: 20px; width: 20px;
    background-color: transparent; border: 2px solid #fff; border-radius: 3px;
    transition: background-color 0.2s;
  }
  .container input:checked ~ .checkmark {
    background-color: #4285f4; border-color: #4285f4;
  }
  .terms-label { color: #ccc; font-size: 14px; }
  .terms-link {
    color: #4285f4; text-decoration: none; cursor: pointer; font-weight: 500;
  }
  .terms-link:hover { text-decoration: underline; }

  .submit-button {
    position: relative; display: block; width: 100%; padding: 12px;
    font-weight: bold; color: #fff; font-size: 16px;
    text-transform: uppercase; overflow: hidden; transition: 0.5s;
    letter-spacing: 3px; background: transparent; border: 1px solid #fff;
    cursor: pointer; border-radius: 5px;
  }
  .submit-button:hover:not(:disabled) { background: #fff; color: #000; }
  .submit-button:disabled { opacity: 0.5; cursor: not-allowed; border-color: #555; }
  
  .submit-button span {
    position: absolute;
    display: block;
  }
  .submit-button span:nth-child(1) { top: 0; left: -100%; width: 100%; height: 2px; background: linear-gradient(90deg, transparent, #fff); animation: btn-anim1 1.5s linear infinite; }
  .submit-button span:nth-child(2) { top: -100%; right: 0; width: 2px; height: 100%; background: linear-gradient(180deg, transparent, #fff); animation: btn-anim2 1.5s linear infinite; animation-delay: 0.25s; }
  .submit-button span:nth-child(3) { bottom: 0; right: -100%; width: 100%; height: 2px; background: linear-gradient(270deg, transparent, #fff); animation: btn-anim3 1.5s linear infinite; animation-delay: 0.5s; }
  .submit-button span:nth-child(4) { bottom: -100%; left: 0; width: 2px; height: 100%; background: linear-gradient(360deg, transparent, #fff); animation: btn-anim4 1.5s linear infinite; animation-delay: 0.75s; }
  @keyframes btn-anim1 { 100% { left: 100%; } }
  @keyframes btn-anim2 { 100% { top: 100%; } }
  @keyframes btn-anim3 { 100% { right: 100%; } }
  @keyframes btn-anim4 { 100% { bottom: 100%; } }
  
  .login-link-text {
    margin-top: 30px; text-align: center; font-size: 0.875rem; color: #9ca3af;
  }
  .a2 { color: #4285f4; text-decoration: none; font-weight: 500; margin-left: 5px; }
  .a2:hover { text-decoration: underline; }

  /* Modal Styles */
  .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.85); display: flex; justify-content: center; align-items: center; z-index: 1000; }
  .modal-content { background: #111; border: 1px solid #333; padding: 30px; border-radius: 10px; max-width: 500px; width: 90%; max-height: 80vh; overflow-y: auto; color: #fff; }
  .modal-content h2 { margin-top: 0; }
  .terms-list { list-style: none; padding: 0; }
  .terms-list li { margin: 15px 0; padding-left: 20px; position: relative; line-height: 1.5; }
  .terms-list li::before { content: "•"; color: #4285f4; font-weight: bold; position: absolute; left: 0; }
  .close-modal { background: #4285f4; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin-top: 20px; display: block; margin-left: auto; }
`;

export default SignUp;


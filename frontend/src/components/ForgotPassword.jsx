import React, { useState } from "react";
import axios from "axios";
import "../ForgotPassword.css";

const ForgotPassword = () => {
  const [step, setStep] = useState(1); // 1 = request link, 2 = reset password
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  // Step 1: Request reset link
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/forgot-password", { email });
      setMessage(res.data.msg);
      setStep(2); // Show reset form after sending email (for demo, in real life user clicks email link)
    } catch (err) {
      setMessage("Something went wrong. Try again.");
    }
  };

  // Step 2: Reset password
  const handleResetSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }
    try {
      const res = await axios.post("http://localhost:5000/api/auth/reset-password", {
        token,
        newPassword,
      });
      setMessage(res.data.msg);
    } catch (err) {
      setMessage("Something went wrong. Try again.");
    }
  };

  return (
    <div className="forgot-container">
      <div className="forgot-box">
        <h2>{step === 1 ? "Forgot Password" : "Reset Password"}</h2>

        {step === 1 ? (
          <form onSubmit={handleEmailSubmit}>
            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Send Reset Link</button>
          </form>
        ) : (
          <form onSubmit={handleResetSubmit}>
            <input
              type="text"
              placeholder="Enter reset token"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <button type="submit">Reset Password</button>
          </form>
        )}

        {message && <p>{message}</p>}
      </div>
    </div>
  );
};

export default ForgotPassword;


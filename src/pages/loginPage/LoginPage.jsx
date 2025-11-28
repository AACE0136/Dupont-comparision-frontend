import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Routing
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "../../authConfig";
import "../.././pages/loginPage/LoginPage.css";
import logo from "../../assets/logo.svg";
import { login, get_current_user } from "../../api/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate(); // ✅ used for routing
  const { instance } = useMsal(); // ✅ MSAL instance for SSO

  const handleEmailChange = (e) => {
    const val = e.target.value;
    setEmail(val);
    setEmailError(val.trim() === "" ? "Email is required" : "");
  };

  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setPassword(val);
    setPasswordError(val.trim() === "" ? "Password is required" : "");
  };

  const handleContinue = async () => {
    if (!email.trim() || !password.trim()) {
      if (!email.trim()) setEmailError("Email is required");
      if (!password.trim()) setPasswordError("Password is required");
      return;
    }

    try {
      setLoading(true);
      const response = await login(email.trim(), password.trim());
      if (response.status === 200) {
        localStorage.setItem("access_token", response.data.access_token);
        const user = await get_current_user();
        if(user.status === 200){
          localStorage.setItem("name", user?.data?.name);
        }
        navigate("/main", { replace: true });
      } else {
        alert("Something went wrong. Please try again later.");
      }
    } catch (error) {
      if (error.response?.status === 401) {
        alert(
          "Login failed: " + (error.response.data.detail || "Invalid credentials")
        );
      } else {
        alert("Something went wrong. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleMicrosoftLogin = async () => {
    try {
      setLoading(true);
      const response = await instance.loginPopup(loginRequest);
      
      // Store the access token and user information
      localStorage.setItem("access_token", response.accessToken);
      localStorage.setItem("name", response.account.name);
      localStorage.setItem("email", response.account.username);
      
      // Navigate to main page
      navigate("/main", { replace: true });
    } catch (error) {
      console.error("Microsoft login failed:", error);
      alert("Microsoft login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login">
      {/* 🔺 Header */}
      <div className="header">
        <div className="logo-wrapper">
          <img src={logo} alt="DuPont Logo" className="logo-top" />
          <div className="vertical-divider" />
          <div className="tool-title">PBI Comparison Tool</div>
        </div>
      </div>

      <h2 className="login-title">Log in your account</h2>

      <div className="form-wrapper">
        {/* Email field */}
        <div className={`material-textfield ${email ? "filled" : ""}`}>
          <input
            type="email"
            value={email}
            onChange={handleEmailChange}
            maxLength={40}
            required
          />
          <label>Email address</label>
          {emailError && <div className="error">{emailError}</div>}
        </div>

        {/* Password field */}
        {email.trim() !== "" && (
          <>
            <div className="spacer" />
            <div className={`material-textfield ${password ? "filled" : ""}`}>
              <input
                type="password"
                value={password}
                onChange={handlePasswordChange}
                maxLength={40}
                required
              />
              <label>Password</label>
              {passwordError && <div className="error">{passwordError}</div>}
            </div>
          </>
        )}

        <div className="spacer" />
        <button
          className="red-button"
          onClick={handleContinue}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Continue"}
        </button>

        <div className="spacer" />
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: "10px", 
          margin: "20px 0" 
        }}>
          <div style={{ flex: 1, height: "1px", backgroundColor: "#ddd" }} />
          <span style={{ color: "#888", fontSize: "14px" }}>OR</span>
          <div style={{ flex: 1, height: "1px", backgroundColor: "#ddd" }} />
        </div>

        <button
          className="microsoft-button"
          onClick={handleMicrosoftLogin}
          disabled={loading}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            padding: "12px 24px",
            backgroundColor: "#fff",
            color: "#5E5E5E",
            border: "1px solid #8C8C8C",
            borderRadius: "4px",
            fontSize: "16px",
            fontWeight: "500",
            cursor: loading ? "not-allowed" : "pointer",
            width: "100%",
            opacity: loading ? 0.6 : 1,
          }}
        >
          <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="1" width="9" height="9" fill="#F25022"/>
            <rect x="11" y="1" width="9" height="9" fill="#7FBA00"/>
            <rect x="1" y="11" width="9" height="9" fill="#00A4EF"/>
            <rect x="11" y="11" width="9" height="9" fill="#FFB900"/>
          </svg>
          {loading ? "Signing in..." : "Sign in with Microsoft"}
        </button>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const allowedUsers = ["Aryaman", "Harjot"]; // Only these users can log in

const Login = () => {
  const [username, setUsername] = useState("");
  const [error, setError] = useState(""); // Error message state
  const navigate = useNavigate();

  const handleLogin = () => {
    if (allowedUsers.includes(username.trim())) {
      localStorage.setItem("user", username);
      navigate("/vote");
    } else {
      setError("Access Denied! Only Aryaman and Harjot can proceed.");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        backgroundImage: "url('/electionday.jpg')", // Change to your image path
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.8)", // Semi-transparent background for better readability
          padding: "20px",
          borderRadius: "10px",
          textAlign: "center",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h2>Login / Signup</h2>
        <input
          type="text"
          placeholder="Enter your name"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            setError(""); // Clear error when typing
          }}
          style={{
            padding: "10px",
            marginBottom: "10px",
            border: "1px solid #ccc",
            borderRadius: "5px",
            width: "80%",
          }}
        />
        <br />
        <button
          onClick={handleLogin}
          style={{
            padding: "10px 15px",
            cursor: "pointer",
            background: "#007BFF",
            color: "white",
            border: "none",
            borderRadius: "5px",
            fontSize: "16px",
          }}
        >
          Proceed
        </button>
        {error && <p style={{ color: "red", fontWeight: "bold", marginTop: "10px" }}>{error}</p>}
      </div>
    </div>
  );
};

export default Login;

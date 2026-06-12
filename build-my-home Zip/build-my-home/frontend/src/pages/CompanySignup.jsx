import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";

function CompanySignup() {
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = async () => {
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      alert("Company successfully signed up!");
      navigate("/company-login");
    } catch (error) {
      alert(error.response?.data?.message || "Company signup failed");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      position: "relative",
      fontFamily: "'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      backgroundColor: "#0F172A", // Dark Slate background
    }}>
      
      {/* Abstract Background Animation suitable for B2B */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        overflow: "hidden",
        zIndex: 0
      }}>
        {/* Subtle grid pattern */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          opacity: 0.5
        }} />

        {/* Abstract floating shapes representing 'products' or 'data blocks' */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`box-${i}`}
            animate={{ 
                y: ["-10vh", "110vh"],
                rotate: [0, 360]
            }}
            transition={{
              duration: 25 + i * 5,
              repeat: Infinity,
              ease: "linear",
              delay: i * -5
            }}
            style={{
              position: "absolute",
              left: `${15 + i * 15}%`,
              width: `${40 + (i % 3) * 20}px`,
              height: `${40 + (i % 3) * 20}px`,
              border: "1px solid rgba(56, 189, 248, 0.3)",
              background: "rgba(56, 189, 248, 0.05)",
              backdropFilter: "blur(4px)",
              borderRadius: i % 2 === 0 ? "8px" : "50%",
              top: "-20%"
            }}
          />
        ))}
        
        {/* Glowing Orb */}
        <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            style={{
                position: "absolute",
                top: "30%", right: "20%",
                width: "400px", height: "400px",
                background: "radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, transparent 70%)",
                borderRadius: "50%",
                filter: "blur(40px)"
            }}
        />
      </div>

      {/* Main Glassmorphism Card (Dark Mode) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{
          width: "480px",
          maxWidth: "90%",
          background: "rgba(30, 41, 59, 0.7)", // slate-800
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          borderRadius: "30px",
          padding: "50px 40px",
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          boxShadow: "0 25px 50px rgba(0,0,0,0.5), inset 0 0 20px rgba(56, 189, 248, 0.05)",
          position: "relative",
          zIndex: 10
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
            <span style={{ 
                background: "rgba(56, 189, 248, 0.1)", 
                color: "#38bdf8", 
                padding: "6px 12px", 
                borderRadius: "20px", 
                fontSize: "12px", 
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "1px"
            }}>
                Partner Portal
            </span>
        </div>
        
        <h1 style={{ margin: "0 0 10px 0", fontSize: "38px", color: "#F8FAFC", fontWeight: "800", letterSpacing: "-0.5px", textAlign: "center" }}>
            Company Signup
        </h1>
        <p style={{ margin: "0 0 30px 0", fontSize: "14px", color: "#94A3B8", textAlign: "center", fontWeight: "500" }}>
          Register your business with Build My Home
        </p>

        <input
          type="text"
          placeholder="Company Name"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          style={inputStyle}
        />
        <input
          type="email"
          placeholder="Company Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          style={{...inputStyle, marginBottom: "25px"}}
        />

        <motion.button
          whileHover={{ boxShadow: "0 0 20px rgba(56, 189, 248, 0.4)" }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSignup}
          style={{
            width: "100%",
            padding: "16px",
            background: "#38bdf8", // Sky blue
            color: "#0F172A",
            border: "none",
            borderRadius: "30px",
            fontSize: "16px",
            fontWeight: "700",
            cursor: "pointer",
            marginBottom: "25px",
            boxShadow: "0 10px 25px rgba(56, 189, 248, 0.2)",
            transition: "all 0.3s ease"
          }}
        >
          Create Business Account
        </motion.button>

        <p style={{ margin: "0 0 15px 0", fontSize: "14px", color: "#94A3B8", textAlign: "center", fontWeight: "500" }}>
          Already registered? <Link to="/company-login" style={{ fontWeight: "700", color: "#F8FAFC", textDecoration: "none" }}>Log in</Link>
        </p>

        <p style={{ margin: "0", fontSize: "14px", color: "#94A3B8", textAlign: "center", fontWeight: "500" }}>
          Are you a regular customer? <Link to="/signup" style={{ fontWeight: "700", color: "#F8FAFC", textDecoration: "none" }}>Sign up here</Link>
        </p>

      </motion.div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "16px 24px",
  marginBottom: "18px",
  borderRadius: "30px",
  border: "1px solid rgba(255, 255, 255, 0.1)",
  background: "rgba(15, 23, 42, 0.6)", // Dark input field
  fontSize: "15px",
  color: "#F8FAFC",
  outline: "none",
  boxSizing: "border-box",
  boxShadow: "inset 0 4px 8px rgba(0,0,0,0.2)",
  transition: "border-color 0.3s ease"
};

export default CompanySignup;

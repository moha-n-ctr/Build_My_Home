import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";

function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = async () => {
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    try {
      alert("Successfully signed up!");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Signup failed");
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
      fontFamily: "'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    }}>
      
      {/* Vibrant Animated House Background (From Login) */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        overflow: "hidden",
        zIndex: 0
      }}>
        {/* Animated Bright Gradient */}
        <motion.div
           animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
           }}
           transition={{ duration: 15, ease: "linear", repeat: Infinity }}
           style={{
              position: "absolute",
              top: 0, left: 0, right: 0, bottom: 0,
              background: "linear-gradient(-45deg, #8138ee, #ff007f, #ff8c00, #8138ee)",
              backgroundSize: "400% 400%",
           }}
        />

        {/* House Animation 1 (Left) */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ position: "absolute", left: "8%", bottom: "15%", opacity: 0.9 }}
        >
          <svg width="280" height="280" viewBox="0 0 100 100" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <motion.path
              d="M10 50 L50 15 L90 50 M20 42 L20 85 L80 85 L80 42 M40 85 L40 55 L60 55 L60 85 M70 30 L70 15 L80 15 L80 40"
              initial={{ pathLength: 0, fill: "rgba(255,255,255,0)" }}
              animate={{ pathLength: 1, fill: "rgba(255,255,255,0.15)" }}
              transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            />
            <motion.rect x="25" y="50" width="12" height="12" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", delay: 1 }} />
            <motion.rect x="63" y="50" width="12" height="12" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", delay: 1.5 }} />
          </svg>
        </motion.div>

        {/* House Animation 2 (Right) */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          style={{ position: "absolute", right: "8%", top: "10%", opacity: 0.7 }}
        >
          <svg width="200" height="200" viewBox="0 0 100 100" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <motion.path
              d="M5 55 L50 15 L95 55 M15 45 L15 90 L85 90 L85 45 M35 90 L35 60 L65 60 L65 90"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            />
            <motion.circle cx="50" cy="35" r="5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", delay: 2 }} />
          </svg>
        </motion.div>

        {/* Floating Clouds */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`cloud-${i}`}
            animate={{ x: ["-10vw", "110vw"] }}
            transition={{
              duration: 25 + i * 15,
              repeat: Infinity,
              ease: "linear",
              delay: i * -12
            }}
            style={{
              position: "absolute",
              top: `${10 + i * 18}%`,
              left: "-15%",
              opacity: 0.4
            }}
          >
            <svg width={80 + i * 20} height="40" viewBox="0 0 24 24" fill="white">
              <path d="M17.5 19c2.481 0 4.5-2.019 4.5-4.5S19.981 10 17.5 10c-.179 0-.352.022-.524.053C16.141 7.151 13.313 5 10 5 6.14 5 3 8.14 3 12c0 .248.016.491.042.731C1.861 13.149 1 14.471 1 16c0 1.654 1.346 3 3 3h13.5z"/>
            </svg>
          </motion.div>
        ))}
      </div>


      {/* Main Glassmorphism Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          width: "850px",
          maxWidth: "90%",
          background: "rgba(255, 255, 255, 0.2)",
          backdropFilter: "blur(25px)",
          WebkitBackdropFilter: "blur(25px)",
          border: "1px solid rgba(255, 255, 255, 0.4)",
          borderRadius: "30px",
          padding: "60px 50px",
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          gap: "60px",
          boxShadow: "0 25px 50px rgba(0,0,0,0.15), inset 0 0 20px rgba(255,255,255,0.2)",
          position: "relative",
          zIndex: 10
        }}
      >
        {/* Left Column - Inputs */}
        <div style={{ flex: "1 1 300px" }}>
          <h1 style={{ margin: "0 0 35px 0", fontSize: "38px", color: "#111", fontWeight: "800", letterSpacing: "-0.5px" }}>Sign Up</h1>
          
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />
          <input
            type="email"
            placeholder="Email Address"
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
            style={{...inputStyle, marginBottom: 0}}
          />
        </div>

        {/* Right Column - Actions */}
        <div style={{ 
          flex: "1 1 300px", 
          display: "flex", 
          flexDirection: "column", 
          justifyContent: "center",
          alignItems: "center"
        }}>
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleSignup}
            style={{
              width: "100%",
              padding: "16px",
              background: "#11141A",
              color: "#fff",
              border: "none",
              borderRadius: "30px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              marginBottom: "30px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
            }}
          >
            Sign Up
          </motion.button>

          <p style={{ margin: "0 0 25px 0", fontSize: "14px", color: "#222", fontWeight: "600" }}>
            Already have an account? <Link to="/login" style={{ fontWeight: "800", color: "#000", textDecoration: "none" }}>Log in</Link>
          </p>

        </div>
      </motion.div>

    </div>
  );
}

// Reusable styling for inputs to keep the code clean
const inputStyle = {
  width: "100%",
  padding: "16px 24px",
  marginBottom: "18px",
  borderRadius: "30px",
  border: "none",
  background: "#F8F9FA",
  fontSize: "15px",
  color: "#333",
  outline: "none",
  boxSizing: "border-box",
  boxShadow: "inset 0 4px 8px rgba(0,0,0,0.03)"
};

// Reusable component for the social buttons
const SocialButton = ({ icon, text }) => {
  return (
    <motion.button
      whileHover={{ backgroundColor: "rgba(255,255,255,0.4)" }}
      whileTap={{ scale: 0.98 }}
      style={{
        width: "100%",
        padding: "14px",
        marginBottom: "15px",
        background: "rgba(255,255,255,0.2)",
        border: "1px solid rgba(0,0,0,0.6)",
        borderRadius: "30px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        cursor: "pointer",
        color: "#111",
        fontSize: "14px",
        fontWeight: "600",
        transition: "background-color 0.2s"
      }}
    >
      {/* Simple SVGs for Google and Facebook */}
      {icon === "google" && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
      )}
      {icon === "facebook" && (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#1877F2" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 12.073C24 5.454 18.627 0 12 0S0 5.454 0 12.073C0 18.066 4.388 23.036 10.125 24v-8.437H7.078v-3.49h3.047V9.418c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.036 24 18.066 24 12.073z"/>
        </svg>
      )}
      {text}
    </motion.button>
  );
};

export default Signup;
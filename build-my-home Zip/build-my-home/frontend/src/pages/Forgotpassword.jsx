import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";

function Forgotpassword() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");

    const handleSendOTP = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/auth/forgot-password", {
                email,
            });

            alert(res.data?.message || "OTP sent successfully!");
        } catch (error) {
            alert(error.response?.data?.message || "Failed to send OTP");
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

            {/* Vibrant Animated House Background */}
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
                            <path d="M17.5 19c2.481 0 4.5-2.019 4.5-4.5S19.981 10 17.5 10c-.179 0-.352.022-.524.053C16.141 7.151 13.313 5 10 5 6.14 5 3 8.14 3 12c0 .248.016.491.042.731C1.861 13.149 1 14.471 1 16c0 1.654 1.346 3 3 3h13.5z" />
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
                    width: "480px", // Same as login
                    maxWidth: "90%",
                    background: "rgba(255, 255, 255, 0.2)",
                    backdropFilter: "blur(25px)",
                    WebkitBackdropFilter: "blur(25px)",
                    border: "1px solid rgba(255, 255, 255, 0.4)",
                    borderRadius: "30px",
                    padding: "50px 40px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "stretch",
                    boxShadow: "0 25px 50px rgba(0,0,0,0.15), inset 0 0 20px rgba(255,255,255,0.2)",
                    position: "relative",
                    zIndex: 10
                }}
            >
                <h1 style={{ margin: "0 0 10px 0", fontSize: "38px", color: "#111", fontWeight: "800", letterSpacing: "-0.5px", textAlign: "center" }}>Forgot Password</h1>
                <p style={{ margin: "0 0 30px 0", fontSize: "14px", color: "#333", textAlign: "center", fontWeight: "600" }}>
                    Enter the registered mail id. And send otp.
                </p>

                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ ...inputStyle, marginBottom: "25px" }}
                />

                <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSendOTP}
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
                        marginBottom: "25px",
                        boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
                    }}
                >
                    Send OTP
                </motion.button>

                <p style={{ margin: "0", fontSize: "14px", color: "#222", textAlign: "center", fontWeight: "600" }}>
                    Remember your password? <Link to="/login" style={{ fontWeight: "800", color: "#000", textDecoration: "none" }}>Log in</Link>
                </p>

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

export default Forgotpassword;

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function DoorAnimation() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/dashboard");
    }, 4500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div
      style={{
        height: "100vh",
        background:
          "radial-gradient(circle at center, #1e293b 0%, #0b1020 45%, #020617 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        position: "relative",
        perspective: "1600px",
      }}
    >
      {/* Background glowing orbs */}
      <motion.div
        style={{
          position: "absolute",
          width: "220px",
          height: "220px",
          borderRadius: "50%",
          background: "#3b82f6",
          filter: "blur(80px)",
          top: "10%",
          left: "12%",
          opacity: 0.22,
        }}
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <motion.div
        style={{
          position: "absolute",
          width: "260px",
          height: "260px",
          borderRadius: "50%",
          background: "#8b5cf6",
          filter: "blur(100px)",
          bottom: "10%",
          right: "12%",
          opacity: 0.2,
        }}
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      {/* Center content */}
      <div
        style={{
          position: "relative",
          width: "320px",
          height: "460px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Light behind the door */}
        <motion.div
          initial={{ opacity: 0.2, scale: 0.8 }}
          animate={{ opacity: [0.25, 0.6, 0.95], scale: [0.8, 1, 1.15] }}
          transition={{ duration: 2.8, ease: "easeInOut" }}
          style={{
            position: "absolute",
            width: "160px",
            height: "340px",
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.95), rgba(96,165,250,0.75))",
            filter: "blur(18px)",
            borderRadius: "14px",
            zIndex: 0,
            boxShadow: "0 0 60px rgba(147,197,253,0.8)",
          }}
        />

        {/* Door frame */}
        <div
          style={{
            position: "absolute",
            width: "320px",
            height: "460px",
            border: "10px solid rgba(120, 113, 108, 0.95)",
            borderRadius: "12px",
            boxShadow:
              "0 20px 60px rgba(0,0,0,0.5), inset 0 0 15px rgba(255,255,255,0.05)",
            background: "rgba(15, 23, 42, 0.18)",
            zIndex: 1,
          }}
        />

        {/* Left door */}
        <motion.div
          initial={{ rotateY: 0 }}
          animate={{ rotateY: -105 }}
          transition={{ duration: 2.2, delay: 0.7, ease: "easeInOut" }}
          style={{
            position: "absolute",
            left: 0,
            width: "160px",
            height: "440px",
            transformOrigin: "left center",
            borderTopLeftRadius: "8px",
            borderBottomLeftRadius: "8px",
            background:
              "linear-gradient(135deg, #5b3a29 0%, #7a4b2f 40%, #4a2d1f 100%)",
            boxShadow:
              "inset 0 0 12px rgba(255,255,255,0.08), 0 10px 20px rgba(0,0,0,0.35)",
            zIndex: 3,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "22%",
              left: "18%",
              width: "64%",
              height: "24%",
              border: "2px solid rgba(255,255,255,0.08)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "18%",
              left: "18%",
              width: "64%",
              height: "32%",
              border: "2px solid rgba(255,255,255,0.08)",
            }}
          />
        </motion.div>

        {/* Right door */}
        <motion.div
          initial={{ rotateY: 0 }}
          animate={{ rotateY: 105 }}
          transition={{ duration: 2.2, delay: 0.7, ease: "easeInOut" }}
          style={{
            position: "absolute",
            right: 0,
            width: "160px",
            height: "440px",
            transformOrigin: "right center",
            borderTopRightRadius: "8px",
            borderBottomRightRadius: "8px",
            background:
              "linear-gradient(135deg, #5b3a29 0%, #7a4b2f 40%, #4a2d1f 100%)",
            boxShadow:
              "inset 0 0 12px rgba(255,255,255,0.08), 0 10px 20px rgba(0,0,0,0.35)",
            zIndex: 3,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "22%",
              right: "18%",
              width: "64%",
              height: "24%",
              border: "2px solid rgba(255,255,255,0.08)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "18%",
              right: "18%",
              width: "64%",
              height: "32%",
              border: "2px solid rgba(255,255,255,0.08)",
            }}
          />
        </motion.div>

        {/* Door handles */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          style={{
            position: "absolute",
            width: "10px",
            height: "42px",
            background: "linear-gradient(to bottom, #facc15, #b45309)",
            borderRadius: "10px",
            left: "48%",
            top: "48%",
            zIndex: 4,
            boxShadow: "0 0 12px rgba(250,204,21,0.4)",
          }}
        />
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          style={{
            position: "absolute",
            width: "10px",
            height: "42px",
            background: "linear-gradient(to bottom, #facc15, #b45309)",
            borderRadius: "10px",
            left: "49.8%",
            top: "48%",
            zIndex: 4,
            boxShadow: "0 0 12px rgba(250,204,21,0.4)",
          }}
        />

        {/* Floor light */}
        <motion.div
          initial={{ opacity: 0.1, scaleX: 0.4 }}
          animate={{ opacity: [0.1, 0.35, 0.6], scaleX: [0.4, 0.85, 1.2] }}
          transition={{ duration: 2.4, delay: 1 }}
          style={{
            position: "absolute",
            bottom: "-34px",
            width: "220px",
            height: "26px",
            background:
              "radial-gradient(circle, rgba(191,219,254,0.95) 0%, rgba(96,165,250,0.35) 45%, transparent 80%)",
            filter: "blur(12px)",
            zIndex: 0,
          }}
        />
      </div>

      {/* Text overlay */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        style={{
          position: "absolute",
          bottom: "60px",
          textAlign: "center",
          color: "white",
        }}
      >
        <h1 style={{ fontSize: "2rem", marginBottom: "10px" }}>
          Entering Your Dream Home
        </h1>
        <p style={{ color: "#cbd5e1", fontSize: "1rem" }}>
          Preparing your smart planning experience...
        </p>
      </motion.div>
    </div>
  );
}

export default DoorAnimation;
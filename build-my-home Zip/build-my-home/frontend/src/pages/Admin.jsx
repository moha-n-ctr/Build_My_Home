import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";

function Admin() {
  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    minSqft: "",
    maxSqft: "",
    cost: "",
    quality: "Premium",
    details: ""
  });

  const handleLogout = () => {
    localStorage.removeItem("companyToken");
    navigate("/company-login");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!formData.name || !formData.minSqft || !formData.maxSqft || !formData.cost) {
        alert("Please fill all required fields.");
        return;
    }

    setLoading(true);
    try {
      // Mock network delay
      await new Promise(resolve => setTimeout(resolve, 800));
      alert("Property model added successfully!");
      setShowForm(false);
      setFormData({ name: "", minSqft: "", maxSqft: "", cost: "", quality: "Premium", details: "" });
    } catch (error) {
      alert("Error adding property. Check console or backend connection.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      backgroundColor: "#0F172A", // Dark Slate background matching company theme
      fontFamily: "'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      color: "#F8FAFC",
      padding: "50px 20px"
    }}>
      
      {/* Subtle background decoration */}
      <div style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          opacity: 0.5,
          zIndex: 0
      }} />

      <div style={{ position: "relative", zIndex: 10, maxWidth: "1000px", margin: "0 auto", width: "100%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
          <div>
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
            <h1 style={{ fontSize: "36px", fontWeight: "800", margin: "10px 0 0 0" }}>Company Dashboard</h1>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            style={{ 
              padding: "10px 20px", 
              background: "rgba(255,255,255,0.1)", 
              color: "#fff", 
              border: "1px solid rgba(255,255,255,0.2)", 
              borderRadius: "20px", 
              cursor: "pointer", 
              backdropFilter: "blur(10px)",
              fontWeight: "600"
            }}
          >
            Log Out
          </motion.button>
        </div>

        <div style={{
          background: "rgba(30, 41, 59, 0.7)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          borderRadius: "20px",
          padding: "40px",
          boxShadow: "0 25px 50px rgba(0,0,0,0.5)"
        }}>
          <h2 style={{ fontSize: "28px", margin: "0 0 10px 0" }}>Welcome back, Partner!</h2>
          <p style={{ color: "#94A3B8", fontSize: "16px", marginBottom: "40px" }}>
            This is your dedicated vendor space. Here you will be able to add new model homes, list your estimates, and manage customer inquiries.
          </p>
          
          {/* Action Cards */}
          {!showForm ? (
              <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                <motion.div 
                  onClick={() => setShowForm(true)}
                  whileHover={{ scale: 1.02, borderColor: "rgba(56, 189, 248, 0.6)" }}
                  style={{
                    flex: "1 1 300px",
                    padding: "30px", 
                    border: "1px dashed rgba(56, 189, 248, 0.3)", 
                    borderRadius: "15px", 
                    textAlign: "center", 
                    color: "#38bdf8",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    background: "rgba(56, 189, 248, 0.05)"
                  }}>
                  <div style={{ fontSize: "32px", marginBottom: "10px" }}>+</div>
                  <div>Add New Property Model</div>
                </motion.div>
    
                <motion.div 
                  whileHover={{ scale: 1.02, borderColor: "rgba(255, 255, 255, 0.4)" }}
                  style={{
                    flex: "1 1 300px",
                    padding: "30px", 
                    border: "1px solid rgba(255, 255, 255, 0.1)", 
                    borderRadius: "15px", 
                    textAlign: "center", 
                    color: "#F8FAFC",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    background: "rgba(255, 255, 255, 0.02)"
                  }}>
                  <div style={{ fontSize: "24px", marginBottom: "10px", fontWeight: "700" }}>Unlimited</div>
                  <div style={{ color: "#94A3B8" }}>Database Storage Limit</div>
                </motion.div>
              </div>
          ) : (
              <motion.form 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                onSubmit={handleSubmit}
                style={{
                    background: "rgba(15, 23, 42, 0.6)",
                    padding: "30px",
                    borderRadius: "15px",
                    border: "1px solid rgba(255,255,255,0.1)"
                }}
              >
                  <h3 style={{ marginTop: 0, color: "#38bdf8" }}>Submit New Model</h3>
                  
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
                    <input name="name" value={formData.name} onChange={handleChange} placeholder="Model Name (e.g. Cozy Villa)" style={inputStyle} required />
                    <input name="cost" value={formData.cost} onChange={handleChange} placeholder="Estimated Cost (e.g. ₹ 80,00,000)" style={inputStyle} required />
                    <input type="number" name="minSqft" value={formData.minSqft} onChange={handleChange} placeholder="Min Sqft" style={inputStyle} required />
                    <input type="number" name="maxSqft" value={formData.maxSqft} onChange={handleChange} placeholder="Max Sqft" style={inputStyle} required />
                    
                    <select name="quality" value={formData.quality} onChange={handleChange} style={inputStyle}>
                        <option value="Standard">Standard Quality</option>
                        <option value="Premium">Premium Quality</option>
                        <option value="Luxury">Luxury Quality</option>
                    </select>
                  </div>
                  
                  <textarea name="details" value={formData.details} onChange={handleChange} placeholder="Property details & description..." style={{...inputStyle, height: "100px", resize: "none"}} />

                  <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                    <motion.button whileTap={{ scale: 0.95 }} type="submit" style={{ flex: 1, padding: "14px", background: "#38bdf8", color: "#0F172A", border: "none", borderRadius: "8px", fontWeight: "700", cursor: "pointer" }}>
                        {loading ? "Saving..." : "Save Product"}
                    </motion.button>
                    <motion.button whileTap={{ scale: 0.95 }} type="button" onClick={() => setShowForm(false)} style={{ padding: "14px 20px", background: "transparent", color: "#F8FAFC", border: "1px solid rgba(255,255,255,0.3)", borderRadius: "8px", fontWeight: "600", cursor: "pointer" }}>
                        Cancel
                    </motion.button>
                  </div>
              </motion.form>
          )}

        </div>
      </div>
    </div>
  );
}

const inputStyle = {
    width: "100%",
    padding: "14px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "8px",
    color: "#fff",
    outline: "none",
    fontSize: "14px"
};

export default Admin;

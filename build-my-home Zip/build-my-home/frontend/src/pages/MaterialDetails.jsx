import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function MaterialDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const home = location.state?.home;

  if (!home) {
    return (
      <div style={{ padding: "50px", color: "white", textAlign: "center", background: "#0F172A", minHeight: "100vh" }}>
        <h2>No Property Selected</h2>
        <button onClick={() => navigate("/property-setup")}>Go Back</button>
      </div>
    );
  }

  // Generate exhaustive mock materials list based on the home selection
  const materials = [
    { name: "Ultra-Grade Portland Cement", supplier: "UltraTech", cost: "₹ 4,50,000", date: "12 Mar 2026" },
    { name: "TMT Rebar Steel (500D)", supplier: "Tata Tiscon", cost: "₹ 8,20,000", date: "15 Mar 2026" },
    { name: "Red Clay Bricks / Blocks", supplier: "Local Kiln Direct", cost: "₹ 2,10,000", date: "18 Mar 2026" },
    { name: "River Sand & Aggregates", supplier: "M-Sand Distributors", cost: "₹ 1,80,000", date: "20 Mar 2026" },
    { name: "Vitrified Floor Tiles (2x4)", supplier: "Kajaria Ceramics", cost: "₹ 3,40,000", date: "25 Mar 2026" },
    { name: "Premium Emulsion Paint", supplier: "Asian Paints", cost: "₹ 1,20,000", date: "02 Apr 2026" },
    { name: "Teak Wood Main Door", supplier: "TimberCrafters", cost: "₹ 85,000", date: "05 Apr 2026" },
    { name: "UPVC Windows & Glass", supplier: "Fenesta", cost: "₹ 2,90,000", date: "08 Apr 2026" },
    { name: "Copper Wiring Bundle", supplier: "Finolex Cables", cost: "₹ 1,60,000", date: "10 Apr 2026" },
    { name: "CPVC Plumbing Pipes", supplier: "Ashirvad Pipes", cost: "₹ 1,15,000", date: "12 Apr 2026" },
    { name: "Bathroom & Sanitary Fixtures", supplier: "Jaquar / Kohler", cost: "₹ 4,50,000", date: "15 Apr 2026" },
    { name: "Modular Kitchen Plywood", supplier: "Greenply", cost: "₹ 2,75,000", date: "18 Apr 2026" },
    { name: "Granite Kitchen Countertop", supplier: "Stonex India", cost: "₹ 95,000", date: "20 Apr 2026" },
    { name: "LED Lighting & Switches", supplier: "Philips / Anchor", cost: "₹ 1,10,000", date: "22 Apr 2026" },
    { name: "Waterproofing Chemicals", supplier: "Dr. Fixit", cost: "₹ 65,000", date: "25 Apr 2026" }
  ];

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#0F172A", // Dark Slate background
      fontFamily: "'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      color: "#F8FAFC",
      padding: "50px 20px"
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        
        <button onClick={() => navigate(-1)} style={{ background: "transparent", color: "#38bdf8", border: "none", fontSize: "16px", cursor: "pointer", marginBottom: "20px" }}>
            &larr; Back to Suggestions
        </button>

        <div style={{ display: "flex", gap: "40px", flexWrap: "wrap", marginBottom: "50px" }}>
            <img src={home.image} alt={home.name} style={{ width: "400px", height: "300px", objectFit: "cover", borderRadius: "20px", boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }} />
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <h1 style={{ fontSize: "42px", margin: "0 0 10px 0" }}>{home.name}</h1>
                <p style={{ fontSize: "18px", color: "#94A3B8", margin: "0 0 5px 0" }}>Quality: {home.quality} • {home.minSqft} - {home.maxSqft} Sqft</p>
                <h2 style={{ color: "#FFD700", margin: "10px 0 20px 0", fontSize: "28px" }}>Total Est. Cost: {home.cost}</h2>
                <p style={{ maxWidth: "500px", color: "#CBD5E1", fontSize: "16px", lineHeight: "1.6" }}>
                    {home.details}
                </p>
            </div>
        </div>

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
                background: "rgba(30, 41, 59, 0.7)",
                backdropFilter: "blur(20px)",
                borderRadius: "20px",
                border: "1px solid rgba(255,255,255,0.1)",
                padding: "40px",
                boxShadow: "0 25px 50px rgba(0,0,0,0.3)"
            }}
        >
            <h2 style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "15px", margin: "0 0 30px 0", color: "#38bdf8" }}>
                Comprehensive Material Receipt
            </h2>

            <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                    <thead>
                        <tr style={{ background: "rgba(255,255,255,0.05)" }}>
                            <th style={thStyle}>Material / Item</th>
                            <th style={thStyle}>Supplier / Purchased From</th>
                            <th style={thStyle}>Purchase Date</th>
                            <th style={thStyle}>Cost</th>
                        </tr>
                    </thead>
                    <tbody>
                        {materials.map((mat, i) => (
                            <motion.tr 
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                            >
                                <td style={tdStyle}>{mat.name}</td>
                                <td style={tdStyle}>{mat.supplier}</td>
                                <td style={tdStyle}>{mat.date}</td>
                                <td style={{...tdStyle, color: "#FFD700", fontWeight: "600"}}>{mat.cost}</td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div style={{ marginTop: "40px", display: "flex", justifyContent: "flex-end" }}>
                <button 
                  onClick={() => navigate('/dashboard')}
                  style={{ padding: "15px 30px", background: "#38bdf8", color: "#0F172A", border: "none", borderRadius: "30px", fontSize: "16px", fontWeight: "700", cursor: "pointer" }}>
                    Proceed to Dashboard Dashboard &rarr;
                </button>
            </div>
        </motion.div>

      </div>
    </div>
  );
}

const thStyle = { padding: "18px 20px", color: "#94A3B8", fontWeight: "600", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px" };
const tdStyle = { padding: "18px 20px", fontSize: "15px", color: "#F8FAFC" };

export default MaterialDetails;

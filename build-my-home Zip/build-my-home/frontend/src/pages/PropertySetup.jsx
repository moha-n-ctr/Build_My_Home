import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";

function PropertySetup() {
  const navigate = useNavigate();
  const [sqft, setSqft] = useState("");
  const [suggestedHomes, setSuggestedHomes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!sqft || isNaN(sqft) || Number(sqft) <= 0) {
      setError("Please enter a valid square footage.");
      return;
    }

    setLoading(true);
    setError("");
    setHasSearched(true);

    try {
      // Mock network delay & return mock data instantly
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const baseSqft = Number(sqft);
      const mockHomes = [];
      const styles = ["Modern", "Villa", "Bungalow", "Cottage", "Mansion", "Minimalist", "Farmhouse", "Contemporary"];
      const images = [
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&q=80",
        "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=600&q=80",
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80"
      ];

      for(let i=1; i<=50; i++) {
        // Build properties dynamically around their requested sqft
        const minS = Math.max(100, baseSqft - Math.floor(Math.random() * 500));
        const maxS = baseSqft + Math.floor(Math.random() * 1000);
        const randCost = Math.floor(baseSqft * (2000 + Math.random() * 1500));
        
        mockHomes.push({
          _id: `home_${i}`,
          name: `${styles[i % styles.length]} Design ${i}`,
          minSqft: minS,
          maxSqft: maxS,
          cost: `₹ ${randCost.toLocaleString('en-IN')}`,
          quality: i % 3 === 0 ? "Luxury" : i % 2 === 0 ? "Premium" : "Standard",
          details: `A beautiful ${styles[i % styles.length].toLowerCase()} optimized perfectly for a plot around ${baseSqft} sqft. Features modern amenities and great lighting.`,
          image: images[i % images.length]
        });
      }

      setSuggestedHomes(mockHomes);
    } catch (err) {
      console.error(err);
      setError("Simulation failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-start",
      position: "relative",
      fontFamily: "'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      padding: "60px 20px"
    }}>
      
      {/* Abstract Background Animation */}
      <div style={{
        position: "fixed",
        top: 0, left: 0, right: 0, bottom: 0,
        zIndex: 0
      }}>
        <motion.div
           animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
           }}
           transition={{ duration: 15, ease: "linear", repeat: Infinity }}
           style={{
              position: "absolute",
              top: 0, left: 0, right: 0, bottom: 0,
              background: "linear-gradient(-45deg, #1A1A2E, #16213E, #0F3460, #1A1A2E)",
              backgroundSize: "400% 400%",
           }}
        />
      </div>

      {/* Form Card */}
      <div style={{ position: "relative", zIndex: 10, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
        
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
            width: "550px",
            maxWidth: "90%",
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            borderRadius: "30px",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
            marginBottom: "40px"
            }}
        >
            <h1 style={{ margin: "0 0 10px 0", fontSize: "32px", color: "#FFF", fontWeight: "800", textAlign: "center" }}>
                Tell Us About Your Plot
            </h1>
            <p style={{ margin: "0 0 30px 0", fontSize: "14px", color: "rgba(255,255,255,0.7)", textAlign: "center", fontWeight: "500" }}>
                Enter your property size to get customized AI model home suggestions.
            </p>
            
            <input
                type="number"
                placeholder="Enter Square Feet (e.g. 2400)"
                value={sqft}
                onChange={(e) => setSqft(e.target.value)}
                style={{
                    width: "100%",
                    padding: "16px 24px",
                    marginBottom: "15px",
                    borderRadius: "30px",
                    border: "none",
                    background: "rgba(255,255,255,0.9)",
                    fontSize: "16px",
                    color: "#111",
                    outline: "none",
                    boxShadow: "inset 0 4px 8px rgba(0,0,0,0.1)"
                }}
            />

            {error && <p style={{ color: "#FF4D4D", margin: "0 0 15px 0", fontSize: "14px" }}>{error}</p>}

            <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleSearch}
                style={{
                    width: "100%",
                    padding: "16px",
                    background: "#0F3460",
                    color: "#fff",
                    border: "1px solid rgba(255,255,255,0.3)",
                    borderRadius: "30px",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "pointer",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
                }}
            >
                {loading ? "Searching..." : "Find Model Homes"}
            </motion.button>

            <p style={{ margin: "15px 0", color: "#FFF", fontSize: "14px", fontWeight: "600", textAlign: "center" }}>OR</p>

            <label style={{
                display: "flex", alignItems: "center", justifyContent: "center", width: "100%", padding: "16px", background: "rgba(255,255,255,0.1)", color: "#fff", border: "1px dashed rgba(255,255,255,0.4)", borderRadius: "30px", fontSize: "16px", fontWeight: "600", cursor: "pointer", transition: "all 0.3s ease", boxSizing: "border-box"
            }}>
                📸 Open Camera to Capture Plot
                <input type="file" accept="image/*" capture="environment" style={{ display: "none" }} onChange={() => {
                    alert("Image successfully captured! AI is analyzing your plot dimensions... (Simulated)");
                    setSqft("2400"); // simulate auto-fill
                }} />
            </label>

        </motion.div>

        {/* Results Container */}
        {hasSearched && !loading && !error && (
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               style={{ width: "100%", maxWidth: "1200px" }}
            >
                <h2 style={{ color: "#FFF", textAlign: "center", marginBottom: "30px", fontWeight: "700" }}>
                    Suggested Homes for {sqft} sqft
                </h2>
                
                {suggestedHomes.length > 0 ? (
                    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "30px" }}>
                        {suggestedHomes.map((home, idx) => (
                            <motion.div
                                key={home._id || idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                style={{
                                    width: "350px",
                                    background: "rgba(255,255,255,0.1)",
                                    backdropFilter: "blur(15px)",
                                    borderRadius: "20px",
                                    overflow: "hidden",
                                    border: "1px solid rgba(255,255,255,0.2)",
                                    boxShadow: "0 15px 30px rgba(0,0,0,0.2)"
                                }}
                            >
                                <div style={{ height: "200px", width: "100%", background: "#ccc", position: "relative" }}>
                                    {/* Placeholder for image if it exists */}
                                    {home.image ? (
                                        <img src={home.image} alt={home.name} style={{ width: "100%", height: "100%", objectFit: "cover" }}/>
                                    ) : (
                                        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#666" }}>No Image</div>
                                    )}
                                </div>
                                <div style={{ padding: "20px" }}>
                                    <h3 style={{ margin: "0 0 10px 0", color: "#FFF", fontSize: "20px" }}>{home.name}</h3>
                                    <p style={{ margin: "0 0 5px 0", color: "#CCC", fontSize: "14px" }}>Ideal for: {home.minSqft} - {home.maxSqft} sqft</p>
                                    <p style={{ margin: "0 0 5px 0", color: "#FFD700", fontSize: "14px", fontWeight: "600" }}>Est. Cost: {home.cost || "Contact for price"}</p>
                                    <p style={{ margin: "0 0 5px 0", color: "#87CEFA", fontSize: "14px" }}>Quality: {home.quality || "Standard"}</p>
                                    <p style={{ margin: "0 0 20px 0", color: "#AAA", fontSize: "14px", marginTop: "10px" }}>{home.details}</p>
                                    
                                    <motion.button
                                        whileHover={{ backgroundColor: "rgba(255,255,255,0.2)" }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => navigate('/material-details', { state: { home } })}
                                        style={{
                                            width: "100%",
                                            background: "rgba(255,255,255,0.1)",
                                            border: "1px solid rgba(255,255,255,0.3)",
                                            color: "#FFF",
                                            padding: "10px",
                                            borderRadius: "15px",
                                            cursor: "pointer",
                                            fontWeight: "600"
                                        }}
                                    >
                                        Select this Model
                                    </motion.button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", padding: "30px", borderRadius: "20px", textAlign: "center", color: "#FFF" }}>
                        We don't have exact models for {sqft} sqft yet. Please try another size!
                    </div>
                )}
            </motion.div>
        )}
      </div>
    </div>
  );
}

export default PropertySetup;

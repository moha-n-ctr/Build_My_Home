import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// ── Today's live mock prices (simulate market fluctuation each day) ──
const getTodaysMaterials = () => {
  const seed = new Date().getDate(); // changes daily

  const fluctuate = (base, pct) => {
    const var_ = ((seed * 7) % (pct * 2)) - pct;
    return Math.round(base * (1 + var_ / 100));
  };

  const currentTime = new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit"
  });

  return [
    {
      id: 1,
      name: "Portland Cement (50 kg bag)",
      brand: "UltraTech",
      image: "https://images.unsplash.com/photo-1590937455499-a48e24d56b58?w=400&q=80",
      quality: "Grade-53 OPC",
      grade: "Premium Construction Grade",
      unit: "per bag",
      basePrice: 380,
      previousPrice: 365,
      price: fluctuate(380, 8),
      quantity: "Min. order: 10 bags",
      stockStatus: "In Stock",
      currentStock: 520,
      availableQuantity: "520 bags available",
      supplier: "Chennai Build Supply",
      shopName: "Sri Murugan Cement Store",
      shopLocation: "No. 14, Poonamallee High Road, Chennai",
      nearbyArea: "Koyambedu, Chennai",
      contact: "+91 98765 40001",
      alternateContact: "+91 91234 56780",
      delivery: "Same day delivery available",
      rating: 4.8,
      warranty: "Manufacturer sealed bags",
      description: "Best for foundation, columns, slabs, and general structural work.",
      discount: "5% bulk discount",
      lastUpdated: currentTime
    },
    {
      id: 2,
      name: "TMT Steel Rebar (12mm, per kg)",
      brand: "Tata Tiscon",
      image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=400&q=80",
      quality: "Fe-500 Grade",
      grade: "High Strength TMT",
      unit: "per kg",
      basePrice: 68,
      previousPrice: 65,
      price: fluctuate(68, 12),
      quantity: "Min. order: 100 kg",
      stockStatus: "Limited Stock",
      currentStock: 2450,
      availableQuantity: "2450 kg available",
      supplier: "Metro Steel Traders",
      shopName: "Raja Steel Mart",
      shopLocation: "No. 31, Ambattur Industrial Estate, Chennai",
      nearbyArea: "Ambattur, Chennai",
      contact: "+91 98765 40002",
      alternateContact: "+91 93456 78910",
      delivery: "Next day delivery available",
      rating: 4.7,
      warranty: "Certified quality batch",
      description: "Strong reinforcement steel for beams, slabs, columns, and load-bearing structures.",
      discount: "3% on 500kg+",
      lastUpdated: currentTime
    },
    {
      id: 3,
      name: "Red Clay Bricks",
      brand: "Local Kiln Premium",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
      quality: "First Class",
      grade: "Machine Cut Premium",
      unit: "per 1000 bricks",
      basePrice: 7500,
      previousPrice: 7200,
      price: fluctuate(7500, 10),
      quantity: "Min. order: 500 bricks",
      stockStatus: "In Stock",
      currentStock: 18000,
      availableQuantity: "18,000 bricks available",
      supplier: "Sri Bricks Depot",
      shopName: "Vinayaga Bricks Yard",
      shopLocation: "GST Road, Tambaram West, Chennai",
      nearbyArea: "Tambaram, Chennai",
      contact: "+91 98765 40003",
      alternateContact: "+91 90031 22211",
      delivery: "Lorry transport available",
      rating: 4.6,
      warranty: "Quality checked before dispatch",
      description: "Durable first-class bricks suitable for compound walls and residential construction.",
      discount: "Free transport above 5000 bricks",
      lastUpdated: currentTime
    },
    {
      id: 4,
      name: "River / M-Sand",
      brand: "SandMaster",
      image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=400&q=80",
      quality: "IS 383 Compliant",
      grade: "Construction Grade Sand",
      unit: "per cubic ft",
      basePrice: 55,
      previousPrice: 52,
      price: fluctuate(55, 15),
      quantity: "Min. order: 50 cft",
      stockStatus: "In Stock",
      currentStock: 8200,
      availableQuantity: "8200 cft available",
      supplier: "Perfect Sand Suppliers",
      shopName: "Balaji Sand Point",
      shopLocation: "No. 9, Red Hills Main Road, Chennai",
      nearbyArea: "Red Hills, Chennai",
      contact: "+91 98765 40004",
      alternateContact: "+91 97890 11223",
      delivery: "Truck delivery available",
      rating: 4.5,
      warranty: "Clean and screened material",
      description: "Suitable for masonry, plastering, and concrete mix preparation.",
      discount: "2% on bulk order",
      lastUpdated: currentTime
    },
    {
      id: 5,
      name: "Vitrified Floor Tiles (2×4 ft)",
      brand: "Kajaria Ceramics",
      image: "https://images.unsplash.com/photo-1562663474-6cbb3eaa4d14?w=400&q=80",
      quality: "Double Charge",
      grade: "Premium Finish",
      unit: "per sq ft",
      basePrice: 65,
      previousPrice: 62,
      price: fluctuate(65, 7),
      quantity: "Min. order: 100 sq ft",
      stockStatus: "In Stock",
      currentStock: 4600,
      availableQuantity: "4600 sq ft available",
      supplier: "Elite Tiles World",
      shopName: "OM Tiles & Interiors",
      shopLocation: "Velachery Main Road, Chennai",
      nearbyArea: "Velachery, Chennai",
      contact: "+91 98765 40005",
      alternateContact: "+91 95000 77661",
      delivery: "Pickup and delivery available",
      rating: 4.9,
      warranty: "Manufacturer warranty available",
      description: "Stylish premium vitrified tiles with glossy finish for modern interiors.",
      discount: "7% on full room package",
      lastUpdated: currentTime
    },
    {
      id: 6,
      name: "Premium Emulsion Paint (20L)",
      brand: "Asian Paints",
      image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&q=80",
      quality: "Interior Shyne",
      grade: "Premium Interior Emulsion",
      unit: "per 20L bucket",
      basePrice: 2800,
      previousPrice: 2750,
      price: fluctuate(2800, 5),
      quantity: "Min. order: 1 bucket",
      stockStatus: "In Stock",
      currentStock: 88,
      availableQuantity: "88 buckets available",
      supplier: "Color House Paint Mart",
      shopName: "Sri Colors Paint Shop",
      shopLocation: "T. Nagar, Chennai",
      nearbyArea: "T. Nagar, Chennai",
      contact: "+91 98765 40006",
      alternateContact: "+91 98410 44882",
      delivery: "Door delivery available",
      rating: 4.8,
      warranty: "Sealed company stock",
      description: "Premium washable interior paint with smooth finish and long-lasting color.",
      discount: "Free brush set",
      lastUpdated: currentTime
    },
    {
      id: 7,
      name: "CPVC Plumbing Pipe (1 inch, per ft)",
      brand: "Ashirvad Pipes",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80",
      quality: "BIS Certified",
      grade: "Hot & Cold Water Grade",
      unit: "per running ft",
      basePrice: 120,
      previousPrice: 115,
      price: fluctuate(120, 9),
      quantity: "Min. order: 20 ft",
      stockStatus: "In Stock",
      currentStock: 1500,
      availableQuantity: "1500 ft available",
      supplier: "PipeLine Traders",
      shopName: "Aqua Flow Pipe Center",
      shopLocation: "Porur Main Road, Chennai",
      nearbyArea: "Porur, Chennai",
      contact: "+91 98765 40007",
      alternateContact: "+91 94444 11229",
      delivery: "Same day supply possible",
      rating: 4.6,
      warranty: "Original branded stock",
      description: "Reliable CPVC pipes for plumbing installations in homes and apartments.",
      discount: "4% on bulk plumbing set",
      lastUpdated: currentTime
    },
    {
      id: 8,
      name: "Copper Electrical Wire (2.5 sq mm)",
      brand: "Finolex Cables",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
      quality: "IS 694 Certified",
      grade: "Heavy Duty Copper Wire",
      unit: "per 90m coil",
      basePrice: 2100,
      previousPrice: 2040,
      price: fluctuate(2100, 6),
      quantity: "Min. order: 1 coil",
      stockStatus: "Limited Stock",
      currentStock: 35,
      availableQuantity: "35 coils available",
      supplier: "Power Cable Point",
      shopName: "Vetri Electricals",
      shopLocation: "Anna Nagar West, Chennai",
      nearbyArea: "Anna Nagar, Chennai",
      contact: "+91 98765 40008",
      alternateContact: "+91 99622 77111",
      delivery: "Store pickup / delivery",
      rating: 4.7,
      warranty: "Original brand sealed box",
      description: "Durable high-conductivity copper wiring suitable for residential electrical work.",
      discount: "2 coils = 3% off",
      lastUpdated: currentTime
    },
    {
      id: 9,
      name: "Waterproofing Chemical (5L)",
      brand: "Dr. Fixit",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80",
      quality: "Pidifin 2K Grade",
      grade: "Advanced Waterproof Grade",
      unit: "per 5L can",
      basePrice: 1400,
      previousPrice: 1350,
      price: fluctuate(1400, 10),
      quantity: "Min. order: 1 can",
      stockStatus: "In Stock",
      currentStock: 64,
      availableQuantity: "64 cans available",
      supplier: "Build Care Chemicals",
      shopName: "SecureSeal Waterproof Hub",
      shopLocation: "Mogappair East, Chennai",
      nearbyArea: "Mogappair, Chennai",
      contact: "+91 98765 40009",
      alternateContact: "+91 90123 88991",
      delivery: "Delivery within city available",
      rating: 4.7,
      warranty: "Company sealed stock",
      description: "Helps prevent leakage and moisture damage in roofs, walls, bathrooms, and terraces.",
      discount: "Flat 4% on 5+ cans",
      lastUpdated: currentTime
    },
    {
      id: 10,
      name: "UPVC Window (3×4 ft)",
      brand: "Fenesta",
      image: "https://images.unsplash.com/photo-1601933562180-eb11f1e6c5c6?w=400&q=80",
      quality: "3-Track Sliding",
      grade: "Premium UPVC Window",
      unit: "per unit",
      basePrice: 14000,
      previousPrice: 13650,
      price: fluctuate(14000, 7),
      quantity: "Customizable sizes",
      stockStatus: "Made to Order",
      currentStock: 18,
      availableQuantity: "18 ready units available",
      supplier: "Vision Windows Gallery",
      shopName: "Fenesta Authorized Outlet",
      shopLocation: "OMR Service Road, Chennai",
      nearbyArea: "Perungudi, Chennai",
      contact: "+91 98765 40010",
      alternateContact: "+91 90922 44451",
      delivery: "Installation support available",
      rating: 4.9,
      warranty: "Brand warranty included",
      description: "Weather-resistant UPVC sliding window with durable framing and smooth operation.",
      discount: "Installation free on 4+ units",
      lastUpdated: currentTime
    },
    {
      id: 11,
      name: "Teak Wood Main Door",
      brand: "TimberCrafters",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&q=80",
      quality: "Grade-1 Teak",
      grade: "Premium Solid Wood",
      unit: "per door",
      basePrice: 28000,
      previousPrice: 27200,
      price: fluctuate(28000, 11),
      quantity: "Standard 7×3.5 ft",
      stockStatus: "Limited Stock",
      currentStock: 12,
      availableQuantity: "12 doors available",
      supplier: "Royal Wood Interiors",
      shopName: "Classic Doors & Frames",
      shopLocation: "Vadapalani, Chennai",
      nearbyArea: "Vadapalani, Chennai",
      contact: "+91 98765 40011",
      alternateContact: "+91 98888 77121",
      delivery: "Delivery and fitting available",
      rating: 4.8,
      warranty: "Wood polish warranty available",
      description: "Premium teak wood main door with elegant finish for stylish and durable entrances.",
      discount: "Free fitting on selected models",
      lastUpdated: currentTime
    },
    {
      id: 12,
      name: "Granite Countertop (per sq ft)",
      brand: "Stonex India",
      image: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=400&q=80",
      quality: "Polished Black",
      grade: "Premium Granite Slab",
      unit: "per sq ft",
      basePrice: 200,
      previousPrice: 190,
      price: fluctuate(200, 8),
      quantity: "Min. order: 10 sq ft",
      stockStatus: "In Stock",
      currentStock: 950,
      availableQuantity: "950 sq ft available",
      supplier: "StoneCraft Surfaces",
      shopName: "Granite World",
      shopLocation: "Ekkaduthangal, Chennai",
      nearbyArea: "Guindy, Chennai",
      contact: "+91 98765 40012",
      alternateContact: "+91 96771 44532",
      delivery: "Cutting and transport available",
      rating: 4.6,
      warranty: "Polish and finish guarantee",
      description: "Elegant polished granite ideal for kitchen counters, stairs, and premium interior finishing.",
      discount: "Free edge polish on bulk",
      lastUpdated: currentTime
    }
  ];
};

// ── Engineers mock data ──
const getEngineersData = () => {
  return [
    {
      id: 1,
      name: "Arun Prakash",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&q=80",
      specialization: "Civil Engineer",
      phone: "+91 98765 12001",
      email: "arun.prakash@buildmyhome.com",
      location: "Anna Nagar, Chennai",
      latitude: 13.0850,
      longitude: 80.2101,
      rating: 4.9,
      completedTasks: 124,
      experience: 11,
      bio: "Specialist in residential planning, foundation work, and premium villa execution.",
      availability: "Available"
    },
    {
      id: 2,
      name: "Meera Krishnan",
      photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80",
      specialization: "Architect",
      phone: "+91 98765 12002",
      email: "meera.krishnan@buildmyhome.com",
      location: "Velachery, Chennai",
      latitude: 12.9791,
      longitude: 80.2209,
      rating: 4.8,
      completedTasks: 98,
      experience: 9,
      bio: "Modern home architect focused on space-efficient designs, elevation, and vastu-aware plans.",
      availability: "Busy"
    },
    {
      id: 3,
      name: "Karthik Raman",
      photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&q=80",
      specialization: "Structural Engineer",
      phone: "+91 98765 12003",
      email: "karthik.raman@buildmyhome.com",
      location: "Tambaram, Chennai",
      latitude: 12.9249,
      longitude: 80.1000,
      rating: 4.7,
      completedTasks: 146,
      experience: 13,
      bio: "Expert in RCC structures, load-bearing calculations, seismic safety, and large-scale home frames.",
      availability: "Available"
    },
    {
      id: 4,
      name: "Priya Nandhini",
      photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&q=80",
      specialization: "Interior Engineer",
      phone: "+91 98765 12004",
      email: "priya.nandhini@buildmyhome.com",
      location: "OMR, Chennai",
      latitude: 12.9177,
      longitude: 80.2296,
      rating: 4.9,
      completedTasks: 87,
      experience: 8,
      bio: "Premium interior execution expert for modular kitchen, storage systems, and luxury finishing.",
      availability: "Available"
    },
    {
      id: 5,
      name: "Sanjay Verma",
      photo: "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=500&q=80",
      specialization: "Site Engineer",
      phone: "+91 98765 12005",
      email: "sanjay.verma@buildmyhome.com",
      location: "Porur, Chennai",
      latitude: 13.0381,
      longitude: 80.1548,
      rating: 4.6,
      completedTasks: 162,
      experience: 14,
      bio: "Strong in on-site supervision, contractor coordination, daily progress tracking, and quality control.",
      availability: "Busy"
    },
    {
      id: 6,
      name: "Divya Shree",
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&q=80",
      specialization: "Architect",
      phone: "+91 98765 12006",
      email: "divya.shree@buildmyhome.com",
      location: "Avadi, Chennai",
      latitude: 13.1143,
      longitude: 80.1098,
      rating: 4.8,
      completedTasks: 109,
      experience: 10,
      bio: "Specializes in contemporary facades, family home layouts, and elegant low-cost architecture.",
      availability: "Available"
    },
    {
      id: 7,
      name: "Naveen Kumar",
      photo: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=500&q=80",
      specialization: "Civil Engineer",
      phone: "+91 98765 12007",
      email: "naveen.kumar@buildmyhome.com",
      location: "T. Nagar, Chennai",
      latitude: 13.0418,
      longitude: 80.2341,
      rating: 4.5,
      completedTasks: 73,
      experience: 6,
      bio: "Handles compact house construction, renovation planning, and cost-effective execution.",
      availability: "Available"
    },
    {
      id: 8,
      name: "Lavanya Sekar",
      photo: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=500&q=80",
      specialization: "Structural Engineer",
      phone: "+91 98765 12008",
      email: "lavanya.sekar@buildmyhome.com",
      location: "Sholinganallur, Chennai",
      latitude: 12.9010,
      longitude: 80.2279,
      rating: 5.0,
      completedTasks: 138,
      experience: 15,
      bio: "Highly experienced in multi-floor house structures, strengthening, and long-life structural planning.",
      availability: "Available"
    }
  ];
};

const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const toRad = (value) => (value * Math.PI) / 180;
  const earthRadius = 6371;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
    Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return (earthRadius * c).toFixed(1);
};

function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("completed"); // 'completed' | 'materials' | 'engineers'
  const [materials] = useState(getTodaysMaterials());

  const [engineers, setEngineers] = useState([]);
  const [userLocation, setUserLocation] = useState({ latitude: 13.0827, longitude: 80.2707 });
  const [geoStatus, setGeoStatus] = useState("Using Chennai as default location");
  const [searchTerm, setSearchTerm] = useState("");
  const [specializationFilter, setSpecializationFilter] = useState("All");
  const [ratingFilter, setRatingFilter] = useState("All");
  const [experienceFilter, setExperienceFilter] = useState("All");
  const [availabilityFilter, setAvailabilityFilter] = useState("All");
  const [sortBy, setSortBy] = useState("nearest");
  const [selectedEngineer, setSelectedEngineer] = useState(null);
  const [selectedMaterial, setSelectedMaterial] = useState(null);

  const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  useEffect(() => {
    setTimeout(() => {
      setProjects([
        { companyName: "BuildMyHome Inc.", engineerName: "Alice Johnson", estimationPrice: "₹ 1,20,00,000", contact: "+91 98765 43210", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80" },
        { companyName: "Dream Builders LLC", engineerName: "Robert Smith", estimationPrice: "₹ 2,50,00,000", contact: "+91 87654 32109", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80" },
        { companyName: "Skyline Constructors", engineerName: "Charlie Brown", estimationPrice: "₹ 4,00,00,000", contact: "+91 76543 21098", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80" }
      ]);
      setLoading(false);
    }, 600);
  }, []);

  useEffect(() => {
    setEngineers(getEngineersData());
  }, []);

  useEffect(() => {
    if (!navigator.geolocation) {
      setGeoStatus("Geolocation not supported. Showing nearby engineers from Chennai");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
        setGeoStatus("Live location detected");
      },
      () => {
        setGeoStatus("Location permission denied. Showing nearby engineers from Chennai");
      }
    );
  }, []);

  const getPriceTrend = (base, current) => {
    if (current > base) return { emoji: "📈", color: "#FF4D4D", label: "Higher than usual" };
    if (current < base) return { emoji: "📉", color: "#4DCC76", label: "Lower than usual" };
    return { emoji: "➡️", color: "#FFD700", label: "Stable" };
  };

  const enrichedEngineers = engineers.map((eng) => ({
    ...eng,
    distance: calculateDistance(
      userLocation.latitude,
      userLocation.longitude,
      eng.latitude,
      eng.longitude
    )
  }));

  const filteredEngineers = enrichedEngineers
    .filter((eng) => {
      const search = searchTerm.toLowerCase();
      const matchesSearch =
        eng.name.toLowerCase().includes(search) ||
        eng.location.toLowerCase().includes(search) ||
        eng.specialization.toLowerCase().includes(search);

      const matchesSpecialization =
        specializationFilter === "All" || eng.specialization === specializationFilter;

      const matchesRating =
        ratingFilter === "All" || eng.rating >= Number(ratingFilter);

      const matchesExperience =
        experienceFilter === "All" ||
        (experienceFilter === "0-5" && eng.experience <= 5) ||
        (experienceFilter === "6-10" && eng.experience >= 6 && eng.experience <= 10) ||
        (experienceFilter === "11+" && eng.experience >= 11);

      const matchesAvailability =
        availabilityFilter === "All" || eng.availability === availabilityFilter;

      return (
        matchesSearch &&
        matchesSpecialization &&
        matchesRating &&
        matchesExperience &&
        matchesAvailability
      );
    })
    .sort((a, b) => {
      if (sortBy === "nearest") return Number(a.distance) - Number(b.distance);
      if (sortBy === "highestRated") return b.rating - a.rating;
      if (sortBy === "mostExperienced") return b.experience - a.experience;
      if (sortBy === "mostCompleted") return b.completedTasks - a.completedTasks;
      return 0;
    });

  const topRatedValue = Math.max(...enrichedEngineers.map((eng) => eng.rating));
  const mostExperiencedValue = Math.max(...enrichedEngineers.map((eng) => eng.experience));
  const specializationOptions = ["All", ...new Set(engineers.map((eng) => eng.specialization))];

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      position: "relative",
      fontFamily: "'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      overflowX: "hidden",
      overflowY: "auto",
      padding: "60px 20px"
    }}>
      {/* Animated background */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}>
        <motion.div
          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{ duration: 15, ease: "linear", repeat: Infinity }}
          style={{
            position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
            background: "linear-gradient(-45deg, #8138ee, #ff007f, #ff8c00, #8138ee)",
            backgroundSize: "400% 400%",
          }}
        />
        <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ position: "absolute", left: "8%", bottom: "15%", opacity: 0.7 }}>
          <svg width="220" height="220" viewBox="0 0 100 100" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 50 L50 15 L90 50 M20 42 L20 85 L80 85 L80 42 M40 85 L40 55 L60 55 L60 85 M70 30 L70 15 L80 15 L80 40" />
          </svg>
        </motion.div>
        <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          style={{ position: "absolute", right: "8%", top: "10%", opacity: 0.5 }}>
          <svg width="180" height="180" viewBox="0 0 100 100" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 55 L50 15 L95 55 M15 45 L15 90 L85 90 L85 45 M35 90 L35 60 L65 60 L65 90" />
          </svg>
        </motion.div>
      </div>

      {/* Main Content */}
      <div style={{ position: "relative", zIndex: 10, maxWidth: "1100px", margin: "0 auto", width: "100%" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", gap: "15px", flexWrap: "wrap" }}>
          <h1 style={{ fontSize: "34px", color: "#fff", fontWeight: "800", margin: 0, textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}>
            Dashboard
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <div style={{ padding: "10px 16px", borderRadius: "18px", background: "rgba(0,0,0,0.25)", color: "#fff", border: "1px solid rgba(255,255,255,0.15)", backdropFilter: "blur(10px)", fontSize: "13px", fontWeight: "600" }}>
              📍 {geoStatus}
            </div>
            <Link to="/" style={{ textDecoration: "none" }}>
              <motion.button whileTap={{ scale: 0.95 }} style={{ padding: "10px 20px", background: "rgba(0,0,0,0.3)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "20px", fontSize: "14px", fontWeight: "600", cursor: "pointer", backdropFilter: "blur(10px)" }}>
                Back Home
              </motion.button>
            </Link>
          </div>
        </div>

        {/* Tab Bar */}
        <div style={{ display: "flex", gap: "15px", marginBottom: "40px", flexWrap: "wrap" }}>
          {["completed", "materials", "engineers"].map(tab => (
            <motion.button
              key={tab}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: "12px 28px",
                borderRadius: "30px",
                border: "none",
                cursor: "pointer",
                fontWeight: "700",
                fontSize: "15px",
                background: activeTab === tab ? "#fff" : "rgba(255,255,255,0.2)",
                color: activeTab === tab ? "#8138ee" : "#fff",
                backdropFilter: "blur(10px)",
                transition: "all 0.3s ease",
                boxShadow: activeTab === tab ? "0 8px 20px rgba(0,0,0,0.2)" : "none"
              }}
            >
              {tab === "completed"
                ? "🏗️  Completed Works"
                : tab === "materials"
                  ? "🧱  Materials & Prices"
                  : "👷  Engineers Near Me"}
            </motion.button>
          ))}
        </div>

        {/* ─── COMPLETED WORKS TAB ─── */}
        {activeTab === "completed" && (
          <div style={{ maxWidth: "650px", margin: "0 auto" }}>
            {loading ? (
              <p style={{ color: "#fff", textAlign: "center", fontSize: "18px" }}>Loading projects...</p>
            ) : projects.map((proj, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.2 }} style={{ marginBottom: "50px" }}>
                <h2 style={{ fontSize: "24px", color: "#fff", fontWeight: "700", marginBottom: "15px", marginLeft: "10px" }}>{proj.companyName}</h2>
                <div style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(25px)", border: "1px solid rgba(255,255,255,0.4)", borderRadius: "20px", padding: "20px", boxShadow: "0 15px 35px rgba(0,0,0,0.15)", display: "flex", flexDirection: "column", gap: "15px" }}>
                  <img src={proj.image} alt={proj.companyName} style={{ width: "100%", height: "220px", objectFit: "cover", borderRadius: "10px" }} />
                  <div style={{ padding: "0 10px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <div style={{ fontSize: "16px", color: "#fff", fontWeight: "600" }}>Engineer: <span style={{ fontWeight: "400" }}>{proj.engineerName}</span></div>
                    <div style={{ fontSize: "16px", color: "#fff", fontWeight: "600" }}>Contact: <span style={{ fontWeight: "400" }}>{proj.contact}</span></div>
                    <div style={{ fontSize: "16px", color: "#fff", fontWeight: "600" }}>Est. Price: <span style={{ fontWeight: "700", color: "#FFD700" }}>{proj.estimationPrice}</span></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* ─── MATERIALS & PRICES TAB ─── */}
        {activeTab === "materials" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Date card */}
            <div style={{ background: "rgba(0,0,0,0.25)", backdropFilter: "blur(10px)", borderRadius: "15px", padding: "15px 25px", marginBottom: "30px", display: "flex", justifyContent: "space-between", alignItems: "center", border: "1px solid rgba(255,255,255,0.2)", gap: "12px", flexWrap: "wrap" }}>
              <div>
                <p style={{ margin: 0, color: "rgba(255,255,255,0.7)", fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px" }}>Market Rates for</p>
                <h2 style={{ margin: "4px 0 0 0", color: "#FFD700", fontSize: "22px", fontWeight: "800" }}>{today}</h2>
              </div>
              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "10px", padding: "8px 16px", color: "#fff", fontSize: "13px", fontWeight: "600" }}>
                🔄 Prices refresh daily
              </div>
            </div>

            {/* Materials Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "25px" }}>
              {materials.map((mat, i) => {
                const trend = getPriceTrend(mat.basePrice, mat.price);
                return (
                  <motion.div
                    key={mat.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.03, boxShadow: "0 20px 50px rgba(0,0,0,0.3)" }}
                    style={{
                      background: "rgba(255,255,255,0.15)",
                      backdropFilter: "blur(20px)",
                      border: "1px solid rgba(255,255,255,0.25)",
                      borderRadius: "20px",
                      overflow: "hidden",
                      boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                      transition: "all 0.3s ease"
                    }}
                  >
                    <div style={{ position: "relative", height: "180px" }}>
                      <img src={mat.image} alt={mat.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      <div style={{ position: "absolute", top: "10px", left: "10px", background: "rgba(0,0,0,0.7)", color: "#fff", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "700" }}>
                        {mat.brand}
                      </div>
                      <div style={{ position: "absolute", top: "10px", right: "10px", background: "rgba(0,0,0,0.7)", color: trend.color, padding: "4px 10px", borderRadius: "20px", fontSize: "13px", fontWeight: "700" }}>
                        {trend.emoji}
                      </div>
                    </div>

                    <div style={{ padding: "18px" }}>
                      <h3 style={{ margin: "0 0 6px 0", fontSize: "16px", fontWeight: "700", color: "#fff", lineHeight: "1.4" }}>
                        {mat.name}
                      </h3>

                      <p style={{ margin: "0 0 6px 0", fontSize: "12px", color: "rgba(255,255,255,0.7)" }}>
                        <strong>Quality:</strong> {mat.quality}
                      </p>

                      <p style={{ margin: "0 0 6px 0", fontSize: "12px", color: "rgba(255,255,255,0.7)" }}>
                        <strong>Grade:</strong> {mat.grade}
                      </p>

                      <p style={{ margin: "0 0 6px 0", fontSize: "12px", color: "rgba(255,255,255,0.7)" }}>
                        <strong>Supplier:</strong> {mat.supplier}
                      </p>

                      <p style={{ margin: "0 0 10px 0", fontSize: "12px", color: mat.stockStatus === "In Stock" ? "#9BFFAE" : "#FFD700", fontWeight: "700" }}>
                        {mat.stockStatus}
                      </p>

                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "10px" }}>
                        <div>
                          <p style={{ margin: 0, fontSize: "22px", fontWeight: "800", color: "#FFD700" }}>
                            ₹ {mat.price.toLocaleString("en-IN")}
                          </p>
                          <p style={{ margin: "2px 0 0 0", fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>
                            {mat.unit}
                          </p>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <p style={{ margin: 0, fontSize: "11px", color: trend.color, fontWeight: "600" }}>
                            {trend.label}
                          </p>
                          <p style={{ margin: "2px 0 0 0", fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>
                            {mat.quantity}
                          </p>
                        </div>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "12px" }}>
                        <div style={{ background: "rgba(0,0,0,0.18)", borderRadius: "12px", padding: "10px" }}>
                          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "11px" }}>Yesterday Price</div>
                          <div style={{ color: "#fff", fontWeight: "700", fontSize: "14px" }}>₹ {mat.previousPrice}</div>
                        </div>
                        <div style={{ background: "rgba(0,0,0,0.18)", borderRadius: "12px", padding: "10px" }}>
                          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "11px" }}>Current Stock</div>
                          <div style={{ color: "#fff", fontWeight: "700", fontSize: "14px" }}>{mat.currentStock}</div>
                        </div>
                      </div>

                      <p style={{ margin: "0 0 8px 0", fontSize: "12px", color: "rgba(255,255,255,0.75)" }}>
                        <strong>Available:</strong> {mat.availableQuantity}
                      </p>

                      <p style={{ margin: "0 0 8px 0", fontSize: "12px", color: "#FFD700", fontWeight: "700" }}>
                        {mat.discount}
                      </p>

                      <p style={{ margin: "0 0 14px 0", fontSize: "11px", color: "rgba(255,255,255,0.45)" }}>
                        Last updated: {mat.lastUpdated}
                      </p>

                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedMaterial(mat)}
                        style={{
                          width: "100%",
                          padding: "12px",
                          borderRadius: "14px",
                          border: "none",
                          background: "#fff",
                          color: "#8138ee",
                          fontWeight: "800",
                          cursor: "pointer"
                        }}
                      >
                        View Full Details
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ─── ENGINEERS TAB ─── */}
        {activeTab === "engineers" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={{
              background: "rgba(255,255,255,0.12)",
              backdropFilter: "blur(18px)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: "22px",
              padding: "22px",
              marginBottom: "28px",
              boxShadow: "0 12px 30px rgba(0,0,0,0.2)"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px", gap: "10px", flexWrap: "wrap" }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: "28px", color: "#fff", fontWeight: "800" }}>Engineers Near Me</h2>
                  <p style={{ margin: "8px 0 0 0", color: "rgba(255,255,255,0.75)", fontSize: "14px" }}>
                    Find nearby construction professionals based on your location, ratings, experience, and availability.
                  </p>
                </div>
                <div style={{
                  background: "rgba(0,0,0,0.25)",
                  color: "#FFD700",
                  padding: "10px 16px",
                  borderRadius: "16px",
                  fontSize: "13px",
                  fontWeight: "700",
                  border: "1px solid rgba(255,255,255,0.15)"
                }}>
                  {filteredEngineers.length} Engineers Found
                </div>
              </div>

              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                gap: "14px",
                marginBottom: "18px"
              }}>
                <input
                  type="text"
                  placeholder="Search by name, location, or specialization"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    padding: "14px 16px",
                    borderRadius: "16px",
                    border: "1px solid rgba(255,255,255,0.18)",
                    outline: "none",
                    background: "rgba(255,255,255,0.14)",
                    color: "#fff",
                    fontSize: "14px",
                    backdropFilter: "blur(10px)"
                  }}
                />

                <select
                  value={specializationFilter}
                  onChange={(e) => setSpecializationFilter(e.target.value)}
                  style={{
                    padding: "14px 16px",
                    borderRadius: "16px",
                    border: "1px solid rgba(255,255,255,0.18)",
                    outline: "none",
                    background: "rgba(255,255,255,0.14)",
                    color: "#fff",
                    fontSize: "14px",
                    backdropFilter: "blur(10px)"
                  }}
                >
                  {specializationOptions.map((option, index) => (
                    <option key={index} value={option} style={{ color: "#000" }}>{option}</option>
                  ))}
                </select>

                <select
                  value={ratingFilter}
                  onChange={(e) => setRatingFilter(e.target.value)}
                  style={{
                    padding: "14px 16px",
                    borderRadius: "16px",
                    border: "1px solid rgba(255,255,255,0.18)",
                    outline: "none",
                    background: "rgba(255,255,255,0.14)",
                    color: "#fff",
                    fontSize: "14px",
                    backdropFilter: "blur(10px)"
                  }}
                >
                  <option value="All" style={{ color: "#000" }}>All Ratings</option>
                  <option value="4.5" style={{ color: "#000" }}>4.5+ Rating</option>
                  <option value="4.7" style={{ color: "#000" }}>4.7+ Rating</option>
                  <option value="4.8" style={{ color: "#000" }}>4.8+ Rating</option>
                  <option value="4.9" style={{ color: "#000" }}>4.9+ Rating</option>
                </select>

                <select
                  value={experienceFilter}
                  onChange={(e) => setExperienceFilter(e.target.value)}
                  style={{
                    padding: "14px 16px",
                    borderRadius: "16px",
                    border: "1px solid rgba(255,255,255,0.18)",
                    outline: "none",
                    background: "rgba(255,255,255,0.14)",
                    color: "#fff",
                    fontSize: "14px",
                    backdropFilter: "blur(10px)"
                  }}
                >
                  <option value="All" style={{ color: "#000" }}>All Experience</option>
                  <option value="0-5" style={{ color: "#000" }}>0 - 5 Years</option>
                  <option value="6-10" style={{ color: "#000" }}>6 - 10 Years</option>
                  <option value="11+" style={{ color: "#000" }}>11+ Years</option>
                </select>

                <select
                  value={availabilityFilter}
                  onChange={(e) => setAvailabilityFilter(e.target.value)}
                  style={{
                    padding: "14px 16px",
                    borderRadius: "16px",
                    border: "1px solid rgba(255,255,255,0.18)",
                    outline: "none",
                    background: "rgba(255,255,255,0.14)",
                    color: "#fff",
                    fontSize: "14px",
                    backdropFilter: "blur(10px)"
                  }}
                >
                  <option value="All" style={{ color: "#000" }}>All Availability</option>
                  <option value="Available" style={{ color: "#000" }}>Available</option>
                  <option value="Busy" style={{ color: "#000" }}>Busy</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{
                    padding: "14px 16px",
                    borderRadius: "16px",
                    border: "1px solid rgba(255,255,255,0.18)",
                    outline: "none",
                    background: "rgba(255,255,255,0.14)",
                    color: "#fff",
                    fontSize: "14px",
                    backdropFilter: "blur(10px)"
                  }}
                >
                  <option value="nearest" style={{ color: "#000" }}>Sort by Nearest</option>
                  <option value="highestRated" style={{ color: "#000" }}>Sort by Highest Rating</option>
                  <option value="mostExperienced" style={{ color: "#000" }}>Sort by Experience</option>
                  <option value="mostCompleted" style={{ color: "#000" }}>Sort by Completed Tasks</option>
                </select>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))", gap: "24px" }}>
              {filteredEngineers.map((eng, index) => (
                <motion.div
                  key={eng.id}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  style={{
                    background: "rgba(255,255,255,0.16)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(255,255,255,0.22)",
                    borderRadius: "24px",
                    overflow: "hidden",
                    boxShadow: "0 18px 40px rgba(0,0,0,0.2)",
                    position: "relative"
                  }}
                >
                  <div style={{ padding: "22px" }}>
                    <div style={{ display: "flex", gap: "16px", alignItems: "center", marginBottom: "16px" }}>
                      <img
                        src={eng.photo}
                        alt={eng.name}
                        style={{
                          width: "84px",
                          height: "84px",
                          borderRadius: "50%",
                          objectFit: "cover",
                          border: "3px solid rgba(255,255,255,0.25)"
                        }}
                      />
                      <div style={{ flex: 1 }}>
                        <h3 style={{ margin: "0 0 4px 0", color: "#fff", fontSize: "20px", fontWeight: "800" }}>{eng.name}</h3>
                        <p style={{ margin: "0 0 6px 0", color: "#FFD700", fontSize: "14px", fontWeight: "700" }}>{eng.specialization}</p>
                        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                          {eng.rating === topRatedValue && (
                            <span style={{ background: "rgba(255,215,0,0.18)", color: "#FFD700", padding: "5px 10px", borderRadius: "999px", fontSize: "11px", fontWeight: "800" }}>
                              ⭐ Top Rated Engineer
                            </span>
                          )}
                          {eng.experience === mostExperiencedValue && (
                            <span style={{ background: "rgba(77,204,118,0.18)", color: "#9BFFAE", padding: "5px 10px", borderRadius: "999px", fontSize: "11px", fontWeight: "800" }}>
                              🏆 Most Experienced
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <p style={{ margin: "0 0 14px 0", color: "rgba(255,255,255,0.78)", fontSize: "14px", lineHeight: "1.6" }}>
                      {eng.bio}
                    </p>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
                      <div style={{ background: "rgba(0,0,0,0.18)", padding: "12px", borderRadius: "16px" }}>
                        <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "12px", marginBottom: "4px" }}>Rating</div>
                        <div style={{ color: "#FFD700", fontWeight: "800", fontSize: "16px" }}>⭐ {eng.rating}/5</div>
                      </div>
                      <div style={{ background: "rgba(0,0,0,0.18)", padding: "12px", borderRadius: "16px" }}>
                        <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "12px", marginBottom: "4px" }}>Completed Tasks</div>
                        <div style={{ color: "#fff", fontWeight: "800", fontSize: "16px" }}>{eng.completedTasks}+</div>
                      </div>
                      <div style={{ background: "rgba(0,0,0,0.18)", padding: "12px", borderRadius: "16px" }}>
                        <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "12px", marginBottom: "4px" }}>Experience</div>
                        <div style={{ color: "#fff", fontWeight: "800", fontSize: "16px" }}>{eng.experience} years</div>
                      </div>
                      <div style={{ background: "rgba(0,0,0,0.18)", padding: "12px", borderRadius: "16px" }}>
                        <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "12px", marginBottom: "4px" }}>Distance</div>
                        <div style={{ color: "#fff", fontWeight: "800", fontSize: "16px" }}>{eng.distance} km</div>
                      </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "18px" }}>
                      <div style={{ color: "#fff", fontSize: "14px" }}><strong>📍 Location:</strong> {eng.location}</div>
                      <div style={{ color: "#fff", fontSize: "14px" }}><strong>📞 Contact:</strong> {eng.phone}</div>
                      <div style={{ color: "#fff", fontSize: "14px", wordBreak: "break-word" }}><strong>✉️ Email:</strong> {eng.email}</div>
                      <div style={{ color: "#fff", fontSize: "14px" }}>
                        <strong>🟢 Availability:</strong>{" "}
                        <span style={{ color: eng.availability === "Available" ? "#9BFFAE" : "#FFD1D1", fontWeight: "700" }}>
                          {eng.availability}
                        </span>
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedEngineer(eng)}
                        style={{
                          padding: "12px",
                          borderRadius: "14px",
                          border: "none",
                          background: "#fff",
                          color: "#8138ee",
                          fontWeight: "800",
                          cursor: "pointer"
                        }}
                      >
                        View Profile
                      </motion.button>

                      <a
                        href={`tel:${eng.phone.replace(/\s+/g, "")}`}
                        style={{
                          padding: "12px",
                          borderRadius: "14px",
                          border: "none",
                          background: "rgba(77,204,118,0.18)",
                          color: "#B8FFD0",
                          fontWeight: "800",
                          cursor: "pointer",
                          textDecoration: "none",
                          textAlign: "center"
                        }}
                      >
                        Call Now
                      </a>

                      <a
                        href={`mailto:${eng.email}`}
                        style={{
                          padding: "12px",
                          borderRadius: "14px",
                          border: "none",
                          background: "rgba(255,255,255,0.14)",
                          color: "#fff",
                          fontWeight: "800",
                          cursor: "pointer",
                          textDecoration: "none",
                          textAlign: "center"
                        }}
                      >
                        Contact Now
                      </a>

                      <a
                        href={`https://wa.me/${eng.phone.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          padding: "12px",
                          borderRadius: "14px",
                          border: "none",
                          background: "rgba(37,211,102,0.2)",
                          color: "#C9FFD9",
                          fontWeight: "800",
                          cursor: "pointer",
                          textDecoration: "none",
                          textAlign: "center"
                        }}
                      >
                        WhatsApp
                      </a>

                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        style={{
                          gridColumn: "1 / -1",
                          padding: "13px",
                          borderRadius: "14px",
                          border: "1px solid rgba(255,255,255,0.18)",
                          background: "linear-gradient(90deg, #ffd700, #ffb347)",
                          color: "#3b1f00",
                          fontWeight: "900",
                          cursor: "pointer"
                        }}
                      >
                        Book Consultation
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredEngineers.length === 0 && (
              <div style={{
                marginTop: "25px",
                textAlign: "center",
                background: "rgba(255,255,255,0.12)",
                padding: "30px",
                borderRadius: "20px",
                color: "#fff",
                fontSize: "16px",
                fontWeight: "600"
              }}>
                No engineers found for your current filters.
              </div>
            )}
          </motion.div>
        )}

      </div>

      {/* Material Details Modal */}
      {selectedMaterial && (
        <div
          onClick={() => setSelectedMaterial(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            padding: "20px"
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "760px",
              background: "linear-gradient(135deg, rgba(129,56,238,0.95), rgba(255,0,127,0.92))",
              borderRadius: "28px",
              border: "1px solid rgba(255,255,255,0.22)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
              overflow: "hidden",
              color: "#fff",
              maxHeight: "90vh",
              overflowY: "auto"
            }}
          >
            <div style={{ padding: "28px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "15px", marginBottom: "20px", flexWrap: "wrap" }}>
                <div style={{ display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap" }}>
                  <img
                    src={selectedMaterial.image}
                    alt={selectedMaterial.name}
                    style={{
                      width: "110px",
                      height: "110px",
                      borderRadius: "18px",
                      objectFit: "cover",
                      border: "3px solid rgba(255,255,255,0.25)"
                    }}
                  />
                  <div>
                    <h2 style={{ margin: "0 0 6px 0", fontSize: "28px", fontWeight: "900" }}>
                      {selectedMaterial.name}
                    </h2>
                    <p style={{ margin: "0 0 8px 0", color: "#FFD700", fontSize: "16px", fontWeight: "800" }}>
                      {selectedMaterial.brand}
                    </p>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      <span style={{ background: "rgba(255,255,255,0.14)", padding: "8px 12px", borderRadius: "999px", fontSize: "13px", fontWeight: "700" }}>
                        ⭐ {selectedMaterial.rating}/5
                      </span>
                      <span style={{ background: "rgba(255,255,255,0.14)", padding: "8px 12px", borderRadius: "999px", fontSize: "13px", fontWeight: "700" }}>
                        📦 {selectedMaterial.currentStock} in stock
                      </span>
                      <span style={{ background: "rgba(255,255,255,0.14)", padding: "8px 12px", borderRadius: "999px", fontSize: "13px", fontWeight: "700" }}>
                        ₹ {selectedMaterial.price} today
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedMaterial(null)}
                  style={{
                    border: "none",
                    background: "rgba(255,255,255,0.14)",
                    color: "#fff",
                    width: "42px",
                    height: "42px",
                    borderRadius: "50%",
                    fontSize: "20px",
                    cursor: "pointer"
                  }}
                >
                  ×
                </button>
              </div>

              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "20px", padding: "18px", marginBottom: "18px" }}>
                <h3 style={{ marginTop: 0, marginBottom: "12px", fontSize: "18px" }}>Material Description</h3>
                <p style={{ margin: 0, lineHeight: "1.8", color: "rgba(255,255,255,0.92)" }}>
                  {selectedMaterial.description}
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "14px", marginBottom: "20px" }}>
                <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "18px", padding: "16px" }}>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)", marginBottom: "6px" }}>Quality</div>
                  <div style={{ fontSize: "17px", fontWeight: "800" }}>{selectedMaterial.quality}</div>
                </div>

                <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "18px", padding: "16px" }}>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)", marginBottom: "6px" }}>Grade</div>
                  <div style={{ fontSize: "17px", fontWeight: "800" }}>{selectedMaterial.grade}</div>
                </div>

                <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "18px", padding: "16px" }}>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)", marginBottom: "6px" }}>Today Price</div>
                  <div style={{ fontSize: "17px", fontWeight: "800" }}>₹ {selectedMaterial.price}</div>
                </div>

                <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "18px", padding: "16px" }}>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)", marginBottom: "6px" }}>Previous Price</div>
                  <div style={{ fontSize: "17px", fontWeight: "800" }}>₹ {selectedMaterial.previousPrice}</div>
                </div>

                <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "18px", padding: "16px" }}>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)", marginBottom: "6px" }}>Stock Status</div>
                  <div style={{ fontSize: "17px", fontWeight: "800" }}>{selectedMaterial.stockStatus}</div>
                </div>

                <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "18px", padding: "16px" }}>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)", marginBottom: "6px" }}>Available Quantity</div>
                  <div style={{ fontSize: "17px", fontWeight: "800" }}>{selectedMaterial.availableQuantity}</div>
                </div>
              </div>

              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "20px", padding: "18px", marginBottom: "18px" }}>
                <h3 style={{ marginTop: 0, marginBottom: "12px", fontSize: "18px" }}>Shop Details</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div><strong>Shop Name:</strong> {selectedMaterial.shopName}</div>
                  <div><strong>Shop Location:</strong> {selectedMaterial.shopLocation}</div>
                  <div><strong>Nearby Area:</strong> {selectedMaterial.nearbyArea}</div>
                  <div><strong>Contact Number:</strong> {selectedMaterial.contact}</div>
                  <div><strong>Alternate Contact:</strong> {selectedMaterial.alternateContact}</div>
                  <div><strong>Supplier:</strong> {selectedMaterial.supplier}</div>
                  <div><strong>Delivery:</strong> {selectedMaterial.delivery}</div>
                  <div><strong>Warranty:</strong> {selectedMaterial.warranty}</div>
                  <div><strong>Offer:</strong> {selectedMaterial.discount}</div>
                  <div><strong>Last Updated:</strong> {selectedMaterial.lastUpdated}</div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px" }}>
                <a
                  href={`tel:${selectedMaterial.contact.replace(/\s+/g, "")}`}
                  style={{
                    textDecoration: "none",
                    textAlign: "center",
                    padding: "14px",
                    borderRadius: "16px",
                    background: "#fff",
                    color: "#8138ee",
                    fontWeight: "900"
                  }}
                >
                  Call Shop
                </a>

                <a
                  href={`https://wa.me/${selectedMaterial.contact.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    textDecoration: "none",
                    textAlign: "center",
                    padding: "14px",
                    borderRadius: "16px",
                    background: "rgba(37,211,102,0.18)",
                    color: "#D9FFE4",
                    fontWeight: "900"
                  }}
                >
                  WhatsApp Shop
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Engineer Profile Modal */}
      {selectedEngineer && (
        <div
          onClick={() => setSelectedEngineer(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            padding: "20px"
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "720px",
              background: "linear-gradient(135deg, rgba(129,56,238,0.95), rgba(255,0,127,0.92))",
              borderRadius: "28px",
              border: "1px solid rgba(255,255,255,0.22)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
              overflow: "hidden",
              color: "#fff"
            }}
          >
            <div style={{ padding: "28px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "15px", marginBottom: "22px", flexWrap: "wrap" }}>
                <div style={{ display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap" }}>
                  <img
                    src={selectedEngineer.photo}
                    alt={selectedEngineer.name}
                    style={{
                      width: "100px",
                      height: "100px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "3px solid rgba(255,255,255,0.28)"
                    }}
                  />
                  <div>
                    <h2 style={{ margin: "0 0 6px 0", fontSize: "28px", fontWeight: "900" }}>{selectedEngineer.name}</h2>
                    <p style={{ margin: "0 0 10px 0", color: "#FFD700", fontSize: "16px", fontWeight: "800" }}>{selectedEngineer.specialization}</p>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      <span style={{ background: "rgba(255,255,255,0.14)", padding: "8px 12px", borderRadius: "999px", fontSize: "13px", fontWeight: "700" }}>
                        ⭐ {selectedEngineer.rating}/5
                      </span>
                      <span style={{ background: "rgba(255,255,255,0.14)", padding: "8px 12px", borderRadius: "999px", fontSize: "13px", fontWeight: "700" }}>
                        📍 {selectedEngineer.distance} km away
                      </span>
                      <span style={{ background: "rgba(255,255,255,0.14)", padding: "8px 12px", borderRadius: "999px", fontSize: "13px", fontWeight: "700" }}>
                        🏗️ {selectedEngineer.completedTasks}+ tasks
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedEngineer(null)}
                  style={{
                    border: "none",
                    background: "rgba(255,255,255,0.14)",
                    color: "#fff",
                    width: "42px",
                    height: "42px",
                    borderRadius: "50%",
                    fontSize: "20px",
                    cursor: "pointer"
                  }}
                >
                  ×
                </button>
              </div>

              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "20px", padding: "18px", marginBottom: "18px" }}>
                <h3 style={{ marginTop: 0, marginBottom: "12px", fontSize: "18px" }}>About Engineer</h3>
                <p style={{ margin: 0, lineHeight: "1.8", color: "rgba(255,255,255,0.9)" }}>{selectedEngineer.bio}</p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "14px", marginBottom: "22px" }}>
                <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "18px", padding: "16px" }}>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)", marginBottom: "6px" }}>Experience</div>
                  <div style={{ fontSize: "18px", fontWeight: "800" }}>{selectedEngineer.experience} years</div>
                </div>
                <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "18px", padding: "16px" }}>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)", marginBottom: "6px" }}>Availability</div>
                  <div style={{ fontSize: "18px", fontWeight: "800" }}>{selectedEngineer.availability}</div>
                </div>
                <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "18px", padding: "16px" }}>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)", marginBottom: "6px" }}>Location</div>
                  <div style={{ fontSize: "18px", fontWeight: "800" }}>{selectedEngineer.location}</div>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "22px" }}>
                <div style={{ fontSize: "15px" }}><strong>Phone:</strong> {selectedEngineer.phone}</div>
                <div style={{ fontSize: "15px", wordBreak: "break-word" }}><strong>Email:</strong> {selectedEngineer.email}</div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px" }}>
                <a
                  href={`tel:${selectedEngineer.phone.replace(/\s+/g, "")}`}
                  style={{
                    textDecoration: "none",
                    textAlign: "center",
                    padding: "14px",
                    borderRadius: "16px",
                    background: "#fff",
                    color: "#8138ee",
                    fontWeight: "900"
                  }}
                >
                  Call Engineer
                </a>
                <a
                  href={`mailto:${selectedEngineer.email}`}
                  style={{
                    textDecoration: "none",
                    textAlign: "center",
                    padding: "14px",
                    borderRadius: "16px",
                    background: "rgba(255,255,255,0.14)",
                    color: "#fff",
                    fontWeight: "900"
                  }}
                >
                  Send Email
                </a>
                <a
                  href={`https://wa.me/${selectedEngineer.phone.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    textDecoration: "none",
                    textAlign: "center",
                    padding: "14px",
                    borderRadius: "16px",
                    background: "rgba(37,211,102,0.18)",
                    color: "#D9FFE4",
                    fontWeight: "900"
                  }}
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
const mongoose = require("mongoose");
const Project = require("./models/Project");
const ModelHome = require("./models/ModelHome");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/buildmyhome")
  .then(async () => {
    console.log("MongoDB Connected for Seeding");
    
    // Clear existing to avoid duplicates if run multiple times
    await Project.deleteMany({});
    await ModelHome.deleteMany({});

    await Project.insertMany([
      { companyName: "BuildMyHome Inc.", engineerName: "Alice Johnson", estimationPrice: "₹ 1,20,00,000", contact: "+91 98765 43210", image: "/images/home1.png" },
      { companyName: "Dream Builders LLC", engineerName: "Robert Smith", estimationPrice: "₹ 2,50,00,000", contact: "+91 87654 32109", image: "/images/home2.png" },
      { companyName: "Skyline Constructors", engineerName: "Charlie Brown", estimationPrice: "₹ 4,00,00,000", contact: "+91 76543 21098", image: "/images/home3.png" }
    ]);

    await ModelHome.insertMany([
      { name: "Compact Studio", minSqft: 500, maxSqft: 1200, details: "Highly efficient studio ideal for small plots, featuring smart storage.", image: "/images/home1.png" },
      { name: "Cozy Villa", minSqft: 1000, maxSqft: 2000, details: "A perfect small family home with 2 bedrooms and efficient space.", image: "/images/home1.png" },
      { name: "Urban Modern", minSqft: 1500, maxSqft: 3500, details: "Sleek, modern design with 3 bedrooms, large windows, and open kitchen.", image: "/images/home2.png" },
      { name: "Luxury Estate", minSqft: 3000, maxSqft: 8000, details: "Expansive luxury home with 5 bedrooms, pool area, and a 3-car garage.", image: "/images/home3.png" },
      { name: "Mansion Supreme", minSqft: 5000, maxSqft: 15000, details: "Ultimate luxury living with multiple levels and sweeping staircases.", image: "/images/home3.png" }
    ]);

    console.log("Database Seeded successfully!");
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

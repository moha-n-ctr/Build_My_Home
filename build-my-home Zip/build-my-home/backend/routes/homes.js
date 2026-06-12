const express = require('express');
const router = express.Router();
const ModelHome = require('../models/ModelHome');

// Get suggested homes by square footage
router.get('/', async (req, res) => {
  try {
    const { sqft } = req.query;
    if (!sqft) return res.status(400).json({ message: "Square footage required" });

    const size = Number(sqft);
    
    // Find homes where the sqft fits between min and max
    const homes = await ModelHome.find({
      minSqft: { $lte: size },
      maxSqft: { $gte: size }
    });

    res.json(homes);
  } catch (err) {
    res.status(500).json({ message: "Server error fetching homes" });
  }
});

// Add a new model home
router.post('/', async (req, res) => {
  try {
    const { name, minSqft, maxSqft, cost, quality, details, image } = req.body;
    
    // Default image if none provided
    const imgUrl = image || "/images/home1.png";

    const newHome = new ModelHome({ 
      name, 
      minSqft: Number(minSqft), 
      maxSqft: Number(maxSqft), 
      cost, 
      quality, 
      details, 
      image: imgUrl 
    });

    await newHome.save();
    res.status(201).json({ message: "Property added successfully", home: newHome });
  } catch (err) {
    console.error("Save error: ", err);
    res.status(500).json({ message: "Server error adding property" });
  }
});

module.exports = router;

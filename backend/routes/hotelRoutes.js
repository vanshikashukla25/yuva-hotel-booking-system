
const express = require("express");
const router = express.Router();
const prisma = require("../lib/prisma");

// GET all hotels
router.get("/", async (req, res) => {
  try {
    const hotels = await prisma.hotel.findMany({
      orderBy: {
        createdAt: "desc"
      }
    });

    res.status(200).json({
      success: true,
      count: hotels.length,
      hotels
    });
  } catch (error) {
    console.error("Error fetching hotels:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch hotels."
    });
  }
});

module.exports = router;
// POST a new hotel
router.post("/", async (req, res) => {
  try {
    const {
      name,
      location,
      description,
      imageUrl,
      pricePerNight,
      rating
    } = req.body;

    const hotel = await prisma.hotel.create({
      data: {
        name,
        location,
        description,
        imageUrl,
        pricePerNight: Number(pricePerNight),
        rating: rating ? Number(rating) : 4.5
      }
    });

    res.status(201).json({
      success: true,
      message: "Hotel added successfully!",
      hotel
    });
  } catch (error) {
    console.error("Error adding hotel:", error);

    res.status(500).json({
      success: false,
      message: "Unable to add hotel."
    });
  }
});
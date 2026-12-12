
const express = require("express");
const router = express.Router();

const prisma = require("../lib/prisma");
const authMiddleware = require("../middleware/authMiddleware");


// CREATE A NEW BOOKING
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { hotelId, checkIn, checkOut, guests } = req.body;

    if (!hotelId || !checkIn || !checkOut || !guests) {
      return res.status(400).json({
        success: false,
        message: "Please provide all booking details."
      });
    }

    const numberOfGuests = Number(guests);

    if (!Number.isInteger(numberOfGuests) || numberOfGuests < 1) {
      return res.status(400).json({
        success: false,
        message: "Guests must be at least 1."
      });
    }

    const startDate = new Date(`${checkIn}T00:00:00.000Z`);
    const endDate = new Date(`${checkOut}T00:00:00.000Z`);

    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime()) ||
      endDate <= startDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select valid check-in and check-out dates."
      });
    }

    const hotel = await prisma.hotel.findUnique({
      where: { id: hotelId }
    });

    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: "Hotel not found."
      });
    }

    const nights = Math.round(
      (endDate - startDate) / (1000 * 60 * 60 * 24)
    );

    const totalPrice = nights * hotel.pricePerNight;

    const booking = await prisma.booking.create({
      data: {
        userId: req.user.userId,
        hotelId,
        checkIn: startDate,
        checkOut: endDate,
        guests: numberOfGuests,
        totalPrice
      },
      include: {
        hotel: true
      }
    });

    res.status(201).json({
      success: true,
      message: "Hotel booked successfully!",
      booking
    });

  } catch (error) {
    console.error("Booking error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to create booking."
    });
  }
});


// GET LOGGED-IN USER'S BOOKINGS
router.get("/my", authMiddleware, async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany({
      where: {
        userId: req.user.userId
      },
      include: {
        hotel: true
      },
      orderBy: {
        createdAt: "desc"
      }
    });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings
    });

  } catch (error) {
    console.error("Fetch bookings error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch bookings."
    });
  }
});

module.exports = router;

const express = require("express");
const { listBuses, createBus } = require("../services/tsrtcDataService");
const { Booking, User, Bus } = require("../models");

const router = express.Router();

router.get("/dashboard", async (req, res, next) => {
  try {
    const [users, buses, bookings] = await Promise.all([
      User.count(),
      Bus.count(),
      Booking.count()
    ]);

    res.json({
      success: true,
      data: {
        users,
        buses,
        bookings
      }
    });
  } catch (error) {
    next(error);
  }
});

router.get("/buses", async (req, res, next) => {
  try {
    const buses = await listBuses(req.query);
    res.json({ success: true, data: buses });
  } catch (error) {
    next(error);
  }
});

router.post("/buses", async (req, res, next) => {
  try {
    const bus = await createBus(req.body);
    res.status(201).json({ success: true, data: bus });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

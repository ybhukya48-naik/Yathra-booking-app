const express = require("express");
const { createBooking, getBookingByPnr, cancelBooking } = require("../services/bookingService");

const router = express.Router();

router.post("/", async (req, res, next) => {
  try {
    const { userId, busId, seatNumbers, journeyDate, totalFare } = req.body;
    const result = await createBooking({
      userId,
      busId,
      seatNumbers,
      journeyDate,
      totalFare
    });

    res.status(201).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
});

router.get("/:pnr", async (req, res, next) => {
  try {
    const booking = await getBookingByPnr(req.params.pnr);
    res.json({ success: true, data: booking });
  } catch (error) {
    next(error);
  }
});

router.put("/:bookingId/cancel", async (req, res, next) => {
  try {
    const booking = await cancelBooking(req.params.bookingId);
    res.json({ success: true, data: booking });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

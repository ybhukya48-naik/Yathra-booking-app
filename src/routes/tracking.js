const express = require("express");
const { trackBusByNumber } = require("../services/tsrtcDataService");
const { getBookingByPnr } = require("../services/bookingService");

const router = express.Router();

router.get("/bus/:busNumber", async (req, res, next) => {
  try {
    const tracked = await trackBusByNumber(req.params.busNumber);
    res.json({ success: true, data: tracked });
  } catch (error) {
    next(error);
  }
});

router.get("/booking/:pnr", async (req, res, next) => {
  try {
    const booking = await getBookingByPnr(req.params.pnr);
    const tracked = await trackBusByNumber(booking.Bus.busNumber);
    res.json({ success: true, data: { booking, tracking: tracked } });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

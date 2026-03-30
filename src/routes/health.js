const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  const dbConnected = Boolean(req.app.locals.dbConnected);
  const dbConnectionError = req.app.locals.dbConnectionError || null;
  const dbInitWarning = req.app.locals.dbInitWarning || null;

  res.json({
    success: true,
    service: "TGSRTC WhatsApp Bot",
    timestamp: new Date().toISOString(),
    mode: dbConnected ? "full" : "degraded",
    database: {
      connected: dbConnected,
      error: dbConnectionError,
      initWarning: dbInitWarning
    }
  });
});

module.exports = router;

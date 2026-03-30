const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");

const rateLimiter = require("./middleware/rateLimiter");
const errorHandler = require("./middleware/errorHandler");
const notFound = require("./middleware/notFound");

const healthRoutes = require("./routes/health");
const webhookRoutes = require("./routes/webhook");
const bookingRoutes = require("./routes/bookings");
const trackingRoutes = require("./routes/tracking");
const adminRoutes = require("./routes/admin");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(rateLimiter);

app.use("/health", healthRoutes);
app.use("/api/webhook", webhookRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/tracking", trackingRoutes);
app.use("/api/admin", adminRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;

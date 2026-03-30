const logger = require("../utils/logger");

function errorHandler(err, req, res, next) {
  logger.error({
    message: err.message,
    path: req.path,
    method: req.method,
    stack: err.stack
  });

  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
}

module.exports = errorHandler;

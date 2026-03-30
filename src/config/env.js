const dotenv = require("dotenv");

dotenv.config({ override: true });

module.exports = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 3000),
  serverUrl: process.env.SERVER_URL || "http://localhost:3000",
  db: {
    dialect: process.env.DB_DIALECT || "postgres",
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 5432),
    name: process.env.DB_NAME || "tgsrtc_bot",
    user: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "postgres",
    storage: process.env.DB_STORAGE || "./data/tgsrtc.sqlite",
    ssl: String(process.env.DB_SSL || "false") === "true",
    sync: String(process.env.DB_SYNC || "true") === "true"
  },
  whatsapp: {
    verifyToken: process.env.WHATSAPP_VERIFY_TOKEN || "change_me",
    accessToken: process.env.WHATSAPP_ACCESS_TOKEN || "",
    phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID || "",
    apiVersion: process.env.WHATSAPP_API_VERSION || "v18.0"
  },
  jwtSecret: process.env.JWT_SECRET || "change_this_secret",
  encryptionKey: process.env.ENCRYPTION_KEY || "change_this_to_a_long_random_32_plus_char_value",
  defaultCurrency: process.env.DEFAULT_CURRENCY || "INR"
};

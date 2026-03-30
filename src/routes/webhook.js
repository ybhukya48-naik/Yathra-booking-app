const express = require("express");
const env = require("../config/env");

const { handleMessage } = require("../whatsapp/messageHandler");
const { sendWhatsAppTextMessage } = require("../whatsapp/waApi");

const router = express.Router();

router.get("/", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === env.whatsapp.verifyToken) {
    return res.status(200).send(challenge);
  }

  return res.sendStatus(403);
});

router.post("/", async (req, res, next) => {
  try {
    const entries = req.body.entry || [];

    for (const entry of entries) {
      for (const change of entry.changes || []) {
        const messages = change.value?.messages || [];

        for (const message of messages) {
          const from = message.from;
          const text = message.text?.body || "";
          const botReply = await handleMessage({ from, text });

          // Send reply using Meta WhatsApp Cloud API
          if (botReply) {
            await sendWhatsAppTextMessage(from, botReply);
          }
        }
      }
    }

    res.status(200).json({ success: true });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

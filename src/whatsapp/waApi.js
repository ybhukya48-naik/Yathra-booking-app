const axios = require('axios');
require('dotenv').config();

const WA_API_URL = `https://graph.facebook.com/v18.0/${process.env.META_WA_PHONE_NUMBER_ID}/messages`;
const ACCESS_TOKEN = process.env.META_WA_ACCESS_TOKEN;

async function sendWhatsAppTextMessage(to, text) {
  try {
    const response = await axios.post(
      WA_API_URL,
      {
        messaging_product: 'whatsapp',
        to,
        type: 'text',
        text: { body: text },
      },
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error sending WhatsApp message:', error.response?.data || error.message);
    throw error;
  }
}

module.exports = { sendWhatsAppTextMessage };

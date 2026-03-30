const { v4: uuidv4 } = require("uuid");
const { Ticket } = require("../models");
const { encryptPayload } = require("../utils/crypto");
const { generateQrDataUrl } = require("../utils/qrGenerator");

function generateTicketNumber() {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.floor(Math.random() * 9000 + 1000);
  return `TK${stamp}${random}`;
}

async function createTicketForBooking(booking) {
  const ticketPayload = {
    bookingId: booking.id,
    pnr: booking.pnr,
    issuedAt: new Date().toISOString(),
    nonce: uuidv4()
  };

  const encryptedPayload = encryptPayload(ticketPayload);
  const qrCodeDataUrl = await generateQrDataUrl(encryptedPayload);

  return Ticket.create({
    bookingId: booking.id,
    ticketNumber: generateTicketNumber(),
    qrCodeDataUrl,
    encryptedPayload
  });
}

module.exports = {
  createTicketForBooking
};

const { v4: uuidv4 } = require("uuid");
const { Booking, User, Bus, Ticket } = require("../models");
const { createTicketForBooking } = require("./ticketService");

function generatePNR() {
  return `PNR${Date.now().toString().slice(-8)}${Math.floor(Math.random() * 90 + 10)}`;
}

async function createBooking(input) {
  const user = await User.findByPk(input.userId);
  const bus = await Bus.findByPk(input.busId);

  if (!user) {
    const error = new Error("User not found");
    error.status = 404;
    throw error;
  }

  if (!bus) {
    const error = new Error("Bus not found");
    error.status = 404;
    throw error;
  }

  const booking = await Booking.create({
    pnr: generatePNR(),
    userId: input.userId,
    busId: input.busId,
    journeyDate: input.journeyDate,
    seatNumbers: input.seatNumbers,
    totalFare: input.totalFare,
    status: "CONFIRMED"
  });

  const ticket = await createTicketForBooking(booking);

  return {
    booking,
    ticket
  };
}

async function getBookingByPnr(pnr) {
  const booking = await Booking.findOne({
    where: { pnr },
    include: [{ model: User }, { model: Bus }, { model: Ticket }]
  });

  if (!booking) {
    const error = new Error("Booking not found");
    error.status = 404;
    throw error;
  }

  return booking;
}

async function cancelBooking(bookingId) {
  const booking = await Booking.findByPk(bookingId);
  if (!booking) {
    const error = new Error("Booking not found");
    error.status = 404;
    throw error;
  }

  if (booking.status === "CANCELLED") {
    return booking;
  }

  booking.status = "CANCELLED";
  await booking.save();
  return booking;
}

module.exports = {
  createBooking,
  getBookingByPnr,
  cancelBooking
};

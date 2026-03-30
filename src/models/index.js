const sequelize = require("../config/database");
const userModel = require("./User");
const busModel = require("./Bus");
const bookingModel = require("./Booking");
const ticketModel = require("./Ticket");

const User = userModel(sequelize);
const Bus = busModel(sequelize);
const Booking = bookingModel(sequelize);
const Ticket = ticketModel(sequelize);

User.hasMany(Booking, { foreignKey: "userId" });
Booking.belongsTo(User, { foreignKey: "userId" });

Bus.hasMany(Booking, { foreignKey: "busId" });
Booking.belongsTo(Bus, { foreignKey: "busId" });

Booking.hasOne(Ticket, { foreignKey: "bookingId" });
Ticket.belongsTo(Booking, { foreignKey: "bookingId" });

module.exports = {
  sequelize,
  User,
  Bus,
  Booking,
  Ticket
};

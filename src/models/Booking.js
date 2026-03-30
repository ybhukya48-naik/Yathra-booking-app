const { DataTypes } = require("sequelize");

function bookingModel(sequelize) {
  return sequelize.define(
    "Booking",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      pnr: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      journeyDate: {
        type: DataTypes.DATEONLY,
        allowNull: false
      },
      seatNumbers: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false,
        defaultValue: []
      },
      totalFare: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
      },
      status: {
        type: DataTypes.ENUM("CONFIRMED", "CANCELLED", "PENDING"),
        defaultValue: "PENDING"
      }
    },
    {
      tableName: "bookings"
    }
  );
}

module.exports = bookingModel;

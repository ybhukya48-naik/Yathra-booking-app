const { DataTypes } = require("sequelize");

function ticketModel(sequelize) {
  return sequelize.define(
    "Ticket",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      ticketNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      qrCodeDataUrl: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      encryptedPayload: {
        type: DataTypes.TEXT,
        allowNull: false
      }
    },
    {
      tableName: "tickets"
    }
  );
}

module.exports = ticketModel;

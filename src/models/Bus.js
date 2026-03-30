const { DataTypes } = require("sequelize");

function busModel(sequelize) {
  return sequelize.define(
    "Bus",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      busNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      serviceType: {
        type: DataTypes.STRING,
        allowNull: false
      },
      capacity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 40
      },
      source: {
        type: DataTypes.STRING,
        allowNull: false
      },
      destination: {
        type: DataTypes.STRING,
        allowNull: false
      }
    },
    {
      tableName: "buses"
    }
  );
}

module.exports = busModel;

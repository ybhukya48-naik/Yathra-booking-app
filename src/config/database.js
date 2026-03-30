const { Sequelize } = require("sequelize");
const env = require("./env");

const isSqlite = env.db.dialect === "sqlite";

const sequelize = isSqlite
  ? new Sequelize({
      dialect: "sqlite",
      storage: env.db.storage,
      logging: false
    })
  : new Sequelize(env.db.name, env.db.user, env.db.password, {
      host: env.db.host,
      port: env.db.port,
      dialect: "postgres",
      logging: false,
      dialectOptions: env.db.ssl
        ? {
            ssl: {
              require: true,
              rejectUnauthorized: false
            }
          }
        : {}
    });

module.exports = sequelize;

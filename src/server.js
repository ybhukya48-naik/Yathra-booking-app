const app = require("./app");
const env = require("./config/env");
const { sequelize } = require("./models");
const { seedDefaultBuses } = require("./services/tsrtcDataService");
const logger = require("./utils/logger");
const { Client } = require("pg");

function quoteIdentifier(value) {
  return `"${String(value).replace(/"/g, '""')}"`;
}

async function ensurePostgresDatabaseExists() {
  if (env.db.dialect !== "postgres") {
    return;
  }

  const adminClient = new Client({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
    database: "postgres"
  });

  await adminClient.connect();

  try {
    const dbName = env.db.name;
    const findDb = async () => adminClient.query("SELECT 1 FROM pg_database WHERE datname = $1", [dbName]);
    const result = await findDb();

    if (result.rowCount === 0) {
      try {
        await adminClient.query(`CREATE DATABASE ${quoteIdentifier(dbName)}`);
        logger.info({ message: `Created missing database ${dbName}` });
      } catch (error) {
        // Another process may create the DB between existence check and CREATE DATABASE.
        const checkAfterError = await findDb();
        if (checkAfterError.rowCount > 0) {
          logger.info({ message: `Database ${dbName} already exists after race condition` });
          return;
        }

        throw error;
      }
    }
  } finally {
    await adminClient.end();
  }
}

async function start() {
  let dbConnected = false;
  let dbConnectionError = null;
  let dbInitWarning = null;

  try {
    try {
      await sequelize.authenticate();
    } catch (error) {
      if (env.db.dialect === "postgres" && /does not exist/i.test(error.message)) {
        await ensurePostgresDatabaseExists();
        await sequelize.authenticate();
      } else {
        throw error;
      }
    }
    dbConnected = true;
  } catch (error) {
    dbConnectionError = error.message;
    logger.error({
      message: "Database connection failed. Starting API in degraded mode.",
      error: error.message
    });
  }

  if (dbConnected && env.db.sync) {
    try {
      await sequelize.sync({ alter: true });
      await seedDefaultBuses();
    } catch (error) {
      dbInitWarning = error.message;
      logger.warn({
        message: "Database connected but schema sync had warnings. API remains available.",
        error: error.message
      });
    }
  }

  app.locals.dbConnected = dbConnected;
  app.locals.dbConnectionError = dbConnectionError;
  app.locals.dbInitWarning = dbInitWarning;

  const server = app.listen(env.port, () => {
    logger.info({
      message: `Server started on port ${env.port}`,
      dbConnected
    });
  });

  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      logger.error({
        message: `Port ${env.port} is already in use. Stop the existing process and restart.`,
        error: error.message
      });
      return;
    }

    logger.error({ message: "Server failed to bind port", error: error.message });
  });
}

start();

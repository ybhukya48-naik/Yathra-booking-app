const { sequelize, User } = require("../models");
const { seedDefaultBuses } = require("../services/tsrtcDataService");

async function sync() {
  await sequelize.sync({ alter: true });
  await seedDefaultBuses();

  const testUserPhone = "919999999999";
  const existing = await User.findOne({ where: { phoneNumber: testUserPhone } });

  if (!existing) {
    await User.create({
      name: "Demo User",
      phoneNumber: testUserPhone
    });
  }

  console.log("Database synced successfully.");
  process.exit(0);
}

sync().catch((error) => {
  console.error("DB sync failed", error);
  process.exit(1);
});

const { Bus } = require("../models");

const routeStops = {
  "Hyderabad-Vijayawada": ["MGBS", "LB Nagar", "Suryapet", "Kodad", "Vijayawada"]
};

function estimateEta(minutesFromNow) {
  return new Date(Date.now() + minutesFromNow * 60 * 1000).toISOString();
}

async function seedDefaultBuses() {
  const count = await Bus.count();
  if (count > 0) {
    return;
  }

  await Bus.bulkCreate([
    {
      busNumber: "TS-07-AB-1234",
      serviceType: "SUPER LUXURY",
      source: "Hyderabad",
      destination: "Vijayawada",
      capacity: 40
    },
    {
      busNumber: "TS-08-CD-5678",
      serviceType: "RAJDHANI",
      source: "Warangal",
      destination: "Hyderabad",
      capacity: 36
    }
  ]);
}

async function listBuses(filters = {}) {
  const where = {};

  if (filters.source) {
    where.source = filters.source;
  }

  if (filters.destination) {
    where.destination = filters.destination;
  }

  return Bus.findAll({ where, order: [["createdAt", "DESC"]] });
}

async function createBus(payload) {
  return Bus.create(payload);
}

async function trackBusByNumber(busNumber) {
  const bus = await Bus.findOne({ where: { busNumber } });

  if (!bus) {
    const error = new Error("Bus not found");
    error.status = 404;
    throw error;
  }

  const progress = Math.floor(Math.random() * 30) + 60;
  const remainingMinutes = Math.floor((100 - progress) * 1.8);

  return {
    busNumber: bus.busNumber,
    serviceType: bus.serviceType,
    route: `${bus.source} -> ${bus.destination}`,
    status: "RUNNING",
    currentLocation: {
      latitude: 17.385 + Math.random() * 0.05,
      longitude: 78.486 + Math.random() * 0.05,
      lastUpdated: new Date().toISOString()
    },
    progress: {
      percentage: progress,
      elapsedMinutes: 180 - remainingMinutes,
      remainingMinutes
    },
    eta: estimateEta(remainingMinutes),
    nextStops: routeStops["Hyderabad-Vijayawada"] || []
  };
}

module.exports = {
  seedDefaultBuses,
  listBuses,
  createBus,
  trackBusByNumber
};

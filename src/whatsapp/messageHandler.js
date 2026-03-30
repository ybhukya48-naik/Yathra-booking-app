const { getSession, updateSession, clearSession } = require("./sessionManager");
const { listBuses, trackBusByNumber } = require("../services/tsrtcDataService");

function normalize(text) {
  return (text || "").trim().toLowerCase();
}

async function handleMessage({ from, text }) {
  const incoming = normalize(text);
  const session = getSession(from);

  if (["hi", "hello", "menu", "start"].includes(incoming)) {
    clearSession(from);
    return "Welcome to TGSRTC WhatsApp Bot. Reply with: Book, Track, or Pass.";
  }

  if (incoming === "book") {
    updateSession(from, { flow: "BOOK", step: "SOURCE", data: {} });
    return "Enter source city (e.g., Hyderabad):";
  }

  if (incoming === "track") {
    updateSession(from, { flow: "TRACK", step: "BUS_NUMBER", data: {} });
    return "Enter bus number (e.g., TS-07-AB-1234):";
  }

  if (incoming === "pass") {
    clearSession(from);
    return "Pass options:\n1) T-24 - Rs 50\n2) Weekly - Rs 300\n3) Monthly - Rs 900\nReply with 1, 2, or 3.";
  }

  if (session.flow === "BOOK" && session.step === "SOURCE") {
    updateSession(from, { step: "DESTINATION", data: { source: text.trim() } });
    return "Enter destination city (e.g., Vijayawada):";
  }

  if (session.flow === "BOOK" && session.step === "DESTINATION") {
    const source = session.data.source;
    const destination = text.trim();
    const buses = await listBuses({ source, destination });

    clearSession(from);

    if (!buses.length) {
      return `No buses found from ${source} to ${destination}. Reply Book to retry.`;
    }

    const lines = buses.map((b, idx) => `${idx + 1}) ${b.busNumber} - ${b.serviceType}`);
    return `Available buses from ${source} to ${destination}:\n${lines.join("\n")}\nFor full booking, use API /api/bookings.`;
  }

  if (session.flow === "TRACK" && session.step === "BUS_NUMBER") {
    try {
      const tracked = await trackBusByNumber(text.trim());
      clearSession(from);
      return `Bus ${tracked.busNumber} is ${tracked.status}. ETA: ${tracked.eta}. Progress: ${tracked.progress.percentage}%.`;
    } catch (error) {
      return "Bus not found. Try again with a valid bus number.";
    }
  }

  return "Invalid input. Reply with Book, Track, Pass, or Menu.";
}

module.exports = {
  handleMessage
};

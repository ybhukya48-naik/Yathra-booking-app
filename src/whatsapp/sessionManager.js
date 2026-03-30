const sessions = new Map();

function getSession(phoneNumber) {
  const existing = sessions.get(phoneNumber);
  if (existing) {
    return existing;
  }

  const initial = {
    flow: null,
    step: null,
    data: {}
  };

  sessions.set(phoneNumber, initial);
  return initial;
}

function updateSession(phoneNumber, patch) {
  const current = getSession(phoneNumber);
  const next = {
    ...current,
    ...patch,
    data: {
      ...current.data,
      ...(patch.data || {})
    }
  };

  sessions.set(phoneNumber, next);
  return next;
}

function clearSession(phoneNumber) {
  sessions.delete(phoneNumber);
}

module.exports = {
  getSession,
  updateSession,
  clearSession
};

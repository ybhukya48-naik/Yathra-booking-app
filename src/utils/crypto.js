const crypto = require("crypto");
const env = require("../config/env");

const key = crypto.createHash("sha256").update(env.encryptionKey).digest();

function encryptPayload(payload) {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
  const encrypted = Buffer.concat([cipher.update(JSON.stringify(payload), "utf8"), cipher.final()]);

  return `${iv.toString("hex")}:${encrypted.toString("hex")}`;
}

function decryptPayload(cipherText) {
  const [ivHex, encryptedHex] = cipherText.split(":");
  const iv = Buffer.from(ivHex, "hex");
  const encryptedText = Buffer.from(encryptedHex, "hex");

  const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
  const decrypted = Buffer.concat([decipher.update(encryptedText), decipher.final()]);

  return JSON.parse(decrypted.toString("utf8"));
}

module.exports = {
  encryptPayload,
  decryptPayload
};

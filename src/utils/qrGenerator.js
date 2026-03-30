const QRCode = require("qrcode");

async function generateQrDataUrl(payloadString) {
  return QRCode.toDataURL(payloadString, {
    errorCorrectionLevel: "M",
    type: "image/png",
    margin: 2,
    width: 320
  });
}

module.exports = {
  generateQrDataUrl
};

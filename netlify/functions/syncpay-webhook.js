const crypto = require("crypto");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method not allowed" };
  }

  const secret = process.env.SYNCPAY_TEST_WEBHOOK_SECRET;

  if (!secret) {
    return { statusCode: 503, body: "Teste nao configurado" };
  }

  const body = event.isBase64Encoded
    ? Buffer.from(event.body || "", "base64").toString("utf8")
    : event.body || "";

  const headers = Object.fromEntries(
    Object.entries(event.headers || {}).map(
      ([k, v]) => [k.toLowerCase(), v]
    )
  );

  const signature = headers["x-syncpay-signature"] || "";
  const match = /^t=(\d+),v1=([a-f0-9]{64})$/i.exec(signature);

  if (!match) {
    return { statusCode: 401, body: "Assinatura invalida" };
  }

  const timestamp = Number(match[1]);

  if (Math.abs(Date.now() / 1000 - timestamp) > 300) {
    return { statusCode: 401, body: "Assinatura expirada" };
  }

  const expected = crypto
    .createHmac("sha256", secret)
    .update(match[1] + "." + body)
    .digest();

  const received = Buffer.from(match[2], "hex");

  if (!crypto.timingSafeEqual(expected, received)) {
    return { statusCode: 401, body: "Assinatura invalida" };
  }

  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      received: true,
      testMode: true
    })
  };
};

exports.handler = async function () {
  const configured = Boolean(
    process.env.SYNCPAY_CLIENT_ID &&
    process.env.SYNCPAY_CLIENT_SECRET
  );

  return {
    statusCode: configured ? 200 : 503,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    },
    body: JSON.stringify({
      configured,
      testMode: true
    })
  };
};

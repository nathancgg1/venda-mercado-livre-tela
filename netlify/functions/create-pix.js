const crypto = require("crypto");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: "Metodo nao permitido"
    };
  }

  const pedido = {
    id: "teste_" + crypto.randomUUID(),
    amount: 249.99,
    status: "pending",
    createdAt: new Date().toISOString(),
    pixCode: "SIMULACAO_SEM_VALOR_FINANCEIRO",
    testMode: true
  };

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    },
    body: JSON.stringify(pedido)
  };
};

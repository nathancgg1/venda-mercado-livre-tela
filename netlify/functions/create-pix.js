
const { getStore } = require("@netlify/blobs");
const crypto = require("crypto");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Metodo nao permitido" })
    };
  }

  try {
    const store = getStore({
      name: "pix-marketplace-orders"
    });

    const id = "teste_" + crypto.randomUUID();

    const pedido = {
      id,
      amount: 249.99,
      status: "pending",
      createdAt: new Date().toISOString(),
      pixCode: "SIMULACAO_SEM_VALOR_FINANCEIRO",
      testMode: true
    };

    await store.setJSON(id, pedido, {
      onlyIfNew: true
    });

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      },
      body: JSON.stringify(pedido)
    };
  } catch (error) {
    console.error("Erro ao salvar pedido:", error);

    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        error: "Falha ao salvar pedido"
      })
    };
  }
};

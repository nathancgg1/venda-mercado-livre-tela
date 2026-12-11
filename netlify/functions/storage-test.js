const { getStore } = require("@netlify/blobs");

exports.handler = async () => {
  try {
    const store = getStore("teste-armazenamento");

    await store.setJSON("registro-teste", {
      testMode: true,
      message: "Armazenamento funcionando"
    });

    const data = await store.get("registro-teste", {
      type: "json",
      consistency: "strong"
    });

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    };

  } catch (error) {
    console.error("Erro Blobs:", error.name, error.message);

    return {
      statusCode: 500,
      body: "Falha no armazenamento"
    };
  }
};

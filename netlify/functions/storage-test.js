const { getStore, connectLambda } = require("@netlify/blobs");

exports.handler = async (event) => {
  try {
    connectLambda(event);

    const store = getStore("teste-armazenamento");

    const data = await store.get("registro-teste", {
      type: "json"
    });

    return {
      statusCode: data ? 200 : 404,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    };

  } catch (error) {
    console.error("Erro Blobs:", error.name, error.message);

    return {
      statusCode: 500,
      body: "Falha na leitura"
    };
  }
};

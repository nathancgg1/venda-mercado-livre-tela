const { getStore } = require("@netlify/blobs");

exports.handler = async () => {
  try {
    const store = getStore("teste-armazenamento");

    await store.setJSON("registro-teste", {
      testMode: true,
      message: "Armazenamento funcionando"
    });

    const data = await store.get("registro-teste", {
      type: "json"
    });

    return {
      statusCode: 200,
      body: JSON.stringify(data)
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: "Falha no armazenamento"
    };
  }
};
} catch (error) {
  console.error("Erro Blobs:", error.name, error.message);
  return {
    statusCode: 500,
    body: "Falha no armazenamento"
  };
}

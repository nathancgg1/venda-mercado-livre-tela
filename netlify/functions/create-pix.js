exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({
        error: 'Método não permitido'
      })
    };
  }

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store'
    },
    body: JSON.stringify({
      id: 'teste_' + Date.now(),
      pixCode: 'SIMULACAO_SEM_VALOR_FINANCEIRO',
      status: 'pending',
      testMode: true
    })
  };
};

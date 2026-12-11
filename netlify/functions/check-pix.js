// Modo de teste: não realiza consultas reais à SyncPay.

exports.handler = async (event) => {
  const reply = (statusCode, data) => ({
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    },
    body: JSON.stringify(data)
  });

  if (event.httpMethod !== 'GET') {
    return reply(405, {
      error: 'Método não permitido'
    });
  }

  const id = String(event.queryStringParameters?.id || '');

  if (!/^teste_\d{1,20}$/.test(id)) {
    return reply(400, {
      error: 'ID de teste inválido'
    });
  }

  return reply(200, {
    status: 'pending',
    testMode: true
  });
};

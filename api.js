// Função serverless para Netlify
exports.handler = async (event, context) => {
  // CORS headers para permitir requisições do frontend
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
  };

  // Responder a preflight requests (OPTIONS)
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: ''
    };
  }

  // GET - Teste de conexão
  if (event.httpMethod === 'GET') {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        message: 'Backend funcionando!',
        timestamp: new Date().toISOString()
      })
    };
  }

  // POST - Receber dados do formulário
  if (event.httpMethod === 'POST') {
    try {
      const data = JSON.parse(event.body);
      
      console.log('Dados recebidos:', data);
      
      // Aqui você pode adicionar lógica para salvar em banco de dados
      // Enviar email, etc.
      
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          success: true,
          message: 'Dados recebidos com sucesso!',
          received: data
        })
      };
    } catch (error) {
      console.error('Erro ao processar dados:', error);
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          success: false,
          message: 'Erro ao processar dados',
          error: error.message
        })
      };
    }
  }

  // Método não suportado
  return {
    statusCode: 405,
    headers,
    body: JSON.stringify({
      message: 'Método não suportado'
    })
  };
};

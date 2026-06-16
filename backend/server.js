const http = require('http');
const fs = require('fs');
const path = require('path');
const ApiControllerClass = require('./controllers/ApiController');

const apiController = new ApiControllerClass();
const PORT = process.env.PORT || 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer(async (req, res) => {
  // Configuração de CORS básica
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Trata requisição preflight OPTIONS
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Parse da URL
  const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
  let pathname = parsedUrl.pathname;
  
  // Normaliza o pathname
  if (pathname.endsWith('/') && pathname.length > 1) {
    pathname = pathname.slice(0, -1);
  }

  const parts = pathname.split('/').filter(Boolean);

  // Roteamento de API (/api/...)
  if (parts[0] === 'api') {
    return apiController.handle(req, res, pathname, parts);
  }

  // Roteamento de Arquivos Estáticos (Frontend)
  // Se for a raiz /, serve o index.html
  let filePath = pathname === '/' ? 'index.html' : pathname;
  
  // Resolve o caminho completo para a pasta frontend
  const fullPath = path.join(__dirname, '..', 'frontend', filePath);

  // Verifica se o arquivo existe e serve
  fs.stat(fullPath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Se não achar o arquivo estático, responde com 404 estático
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`<h1>404 - Arquivo Não Encontrado</h1><p>O recurso estático <strong>${pathname}</strong> não foi encontrado no servidor.</p>`);
      return;
    }

    // Identifica o Content-Type adequado
    const ext = path.extname(fullPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    // Lê o arquivo e escreve no stream de resposta
    res.writeHead(200, { 'Content-Type': contentType });
    const stream = fs.createReadStream(fullPath);
    stream.on('error', (streamErr) => {
      console.error('Erro de leitura de arquivo:', streamErr);
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>500 - Erro Interno do Servidor</h1>');
      }
    });
    stream.pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`========================================================`);
  console.log(`   SafeWork - Servidor Saúde e Segurança Inicializado   `);
  console.log(`   Acesse a aplicação em: http://localhost:${PORT}      `);
  console.log(`========================================================`);
});

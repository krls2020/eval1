const http = require('http');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('w3 edge Y');
  } else if (req.method === 'GET' && req.url === '/z') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('z');
  } else if (req.method === 'GET' && req.url === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('ok');
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('not found');
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`listening on ${port}`);
});

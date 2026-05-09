const http = require('http');

const server = http.createServer((req, res) => {
    if (req.method === 'GET') {
        if (req.url === '/') {
            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end('hello');
        } else if (req.url === '/health') {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ status: 'ok', message: 'Service is healthy' }));
        } else {
            res.writeHead(404);
            res.end();
        }
    }
});

server.listen(8081, '0.0.0.0', () => {
    console.log('Server running on port 8081');
});

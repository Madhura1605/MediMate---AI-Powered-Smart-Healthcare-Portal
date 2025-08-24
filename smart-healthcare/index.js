// index.js
const http = require('http');

const server = http.createServer((req, res) => {
  res.end("Hello from Node.js Server!");
});

server.listen(3001, () => {
  console.log("Server running at http://localhost:3001");
});

const http = require("http");
const routes = require("#routes/booksRoutes");
const config = require("#config");

const server = http.createServer((req, res) => {
  routes(req, res);
});

server.listen(config.PORT, config.HOSTNAME, () => {
  console.log(`Server running at http://${config.HOSTNAME}:${config.PORT}`);
});
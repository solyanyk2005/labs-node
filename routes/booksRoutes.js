const { getBooks } = require("#controllers/booksController");

module.exports = function routes(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "GET" && url.pathname === "/books") {
    return getBooks(req, res, Object.fromEntries(url.searchParams));
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Route not found" }));
};
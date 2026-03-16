const service = require("#services/booksService");

function getBooks(req, res, query) {
  const books = service.getBooks(query.author);

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ count: books.length, items: books }));
}

module.exports = { getBooks };
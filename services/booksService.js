const repo = require("#repositories/booksRepository");

function getBooks(author) {
  let books = repo.getAll();

  if (author) {
    books = books.filter(
      b => b.author.toLowerCase() === author.toLowerCase()
    );
  }

  return books;
}

module.exports = { getBooks };
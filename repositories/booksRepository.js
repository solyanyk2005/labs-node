let BOOKS = require("#data");

function getAll() {
  return BOOKS;
}

function add(book) {
  BOOKS.push(book);
  return book;
}

function remove(id) {
  const index = BOOKS.findIndex(b => b.id === id);
  if (index !== -1) {
    return BOOKS.splice(index, 1);
  }
}

module.exports = { getAll, add, remove };
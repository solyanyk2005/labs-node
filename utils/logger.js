function log(message) {
  const date = new Date().toISOString();
  console.log(`[${date}] ${message}`);
}

module.exports = { log };
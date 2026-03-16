require("dotenv").config();

module.exports = {
  PORT: process.env.PORT || 3000,
  HOSTNAME: process.env.HOSTNAME || "localhost",
};
require("dotenv").config();

module.exports = {
  secret: process.env.JWT_SECRET,
  timer: parseInt(process.env.JWT_EXPIRES_IN) || 1800000,
};
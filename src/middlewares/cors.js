const cors = require("cors");

// Разрешаем localhost и 127.0.0.1 на любом порту
module.exports = cors({
  origin: /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/,
});

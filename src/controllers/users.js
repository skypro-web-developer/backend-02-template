const User = require("../models/user");
const createController = require("./crud");

module.exports = createController(User, "Пользователь не найден");

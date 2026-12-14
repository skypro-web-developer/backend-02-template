const Book = require("../models/book");
const createController = require("./crud");

module.exports = createController(Book, "Книга не найдена");

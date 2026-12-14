const notFound = (req, res) => {
  res.status(404).json({ message: "Роут не найден" });
};

const errorHandler = (error, req, res, next) => {
  if (error.name === "ValidationError") {
    return res.status(400).json({ message: error.message });
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Некорректный JSON" });
  }

  console.error(error);
  return res
    .status(500)
    .json({ message: "Ошибка сервера", error: error.message });
};

module.exports = { notFound, errorHandler };

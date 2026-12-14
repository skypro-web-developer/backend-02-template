const { isValidObjectId } = require("mongoose");

// Общая логика CRUD для любой модели
const createController = (Model, notFoundMessage) => {
  const sendNotFound = (res) =>
    res.status(404).json({ message: notFoundMessage });

  // Берём из тела запроса только поля модели
  const pickFields = (body = {}) =>
    Object.fromEntries(
      Object.entries(body).filter(
        ([key]) => key !== "_id" && Object.hasOwn(Model.schema.paths, key),
      ),
    );

  const getAll = async (req, res) => {
    res.json(await Model.find());
  };

  const create = async (req, res) => {
    const entity = await Model.create(pickFields(req.body));
    res.status(201).json(entity);
  };

  const getById = async (req, res) => {
    const { id } = req.params;
    const entity = isValidObjectId(id) && (await Model.findById(id));
    if (!entity) return sendNotFound(res);
    res.json(entity);
  };

  const update = async (req, res) => {
    const { id } = req.params;
    const entity = isValidObjectId(id) && (await Model.findById(id));
    if (!entity) return sendNotFound(res);
    entity.set(pickFields(req.body));
    await entity.save();
    res.json(entity);
  };

  const remove = async (req, res) => {
    const { id } = req.params;
    const entity = isValidObjectId(id) && (await Model.findByIdAndDelete(id));
    if (!entity) return sendNotFound(res);
    res.json(entity);
  };

  return { getAll, create, getById, update, remove };
};

module.exports = createController;

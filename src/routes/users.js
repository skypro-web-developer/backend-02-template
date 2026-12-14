const { Router } = require("express");
const controller = require("../controllers/users");

const router = Router();

router.get("/", controller.getAll);
router.post("/", controller.create);
router.get("/:id", controller.getById);
router.put("/:id", controller.update);
router.patch("/:id", controller.update);
router.delete("/:id", controller.remove);

module.exports = router;

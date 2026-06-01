const express = require('express');
const router = express.Router();

const servicoController = require('../controllers/servicos.controller');
const checkToken = require("../middleware");

router.get("/", checkToken, servicoController.getAll);
router.get("/:id", checkToken, servicoController.getById);
router.post("/", servicoController.create);
router.put("/:id", checkToken, servicoController.update);
router.delete("/:id", checkToken, servicoController.delete);

module.exports = router;
const express = require('express');
const router = express.Router();

const pedidoController = require('../controllers/pedido.controller');
const checkToken = require("../middleware");

router.get("/", checkToken, pedidoController.getAll);
router.get("/:id", checkToken, pedidoController.getById);
router.post("/", pedidoController.create);
router.put("/:id", checkToken, pedidoController.update);
router.delete("/:id", checkToken, pedidoController.delete);

module.exports = router;
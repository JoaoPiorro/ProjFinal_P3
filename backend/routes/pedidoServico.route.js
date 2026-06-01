const express = require('express');
const router = express.Router();

const pedidoServicoController = require('../controllers/pedido_servico.controller');
const checkToken = require("../middleware");


router.get("/", checkToken, pedidoServicoController.getAll);
router.get("/:id", checkToken, pedidoServicoController.getById);
router.post("/", pedidoServicoController.create);
router.put("/:id", checkToken, pedidoServicoController.update);
router.delete("/:id", checkToken, pedidoServicoController.delete);

module.exports = router;
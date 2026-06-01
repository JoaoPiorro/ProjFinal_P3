const express = require('express');
const router = express.Router();

const veiculoController = require('../controllers/veiculo.controller');
const checkToken = require("../middleware");

router.get("/", checkToken, veiculoController.getAllVeiculos);
router.get("/:id", checkToken, veiculoController.getVeiculoById);
router.post("/", veiculoController.createVeiculo);
router.put("/:id", checkToken, veiculoController.updateVeiculo);
router.delete("/:id", checkToken, veiculoController.deleteVeiculo);

module.exports = router;
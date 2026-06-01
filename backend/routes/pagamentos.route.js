const express = require('express');
const router = express.Router();
const pagamentoController = require('../controllers/pagamento.controller');
const checkToken = require("../middleware");
router.post("/", pagamentoController.createPagamento);

router.get("/", checkToken, pagamentoController.getAllPagamentos);

module.exports = router;
const express = require('express');
const router = express.Router();

const utilizadorController = require('../controllers/user.controller');
const checkToken = require("../middleware");

router.get("/", checkToken, utilizadorController.getAllUtilizadores);
router.get("/:id", checkToken, utilizadorController.getUtilizadorById);
router.post("/", utilizadorController.createUtilizador);
router.put("/:id", checkToken, utilizadorController.updateUtilizador);
router.delete("/:id", checkToken, utilizadorController.deleteUtilizador);

module.exports = router;
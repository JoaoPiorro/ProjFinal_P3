const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");
const checkToken = require("../middleware");


router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/refresh-token", authController.refreshToken);
router.post("/logout", checkToken, authController.logout);

module.exports = router;
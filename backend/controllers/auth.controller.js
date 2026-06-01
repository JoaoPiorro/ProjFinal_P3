const User = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const config = require("../config/config");

const endpoints = {};

endpoints.register = async (req, res, next) => {
  const { nome, email, password, telefone } = req.body;
  try {
    if (!email || !password || !nome) {
      return res.status(400).json({
        success: false,
        message: "Nome, email e password são obrigatórios."
      });
    }

    const user = await User.create({
      nome,
      email,
      password, 
      telefone
    });

    res.status(201).json({
      success: true,
      message: "Utilizador criado com sucesso.",
      data: { id: user.id, nome: user.nome, email: user.email }
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

endpoints.login = async (req, res, next) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(403).json({ success: false, message: "Dados inválidos." });
    
    const isMatch = await user.validPassword(password);
    if (!isMatch) return res.status(403).json({ success: false, message: "Dados inválidos." });

    const token = jwt.sign({ id: user.id, email: user.email }, config.secret, { expiresIn: config.timer });

    res.status(200).json({ success: true, accessToken: token });
  } catch (error) { next(error); }
};

endpoints.refreshToken = async (req, res) => {
  res.status(501).json({ message: "Refresh Token ainda não implementado" });
};

endpoints.logout = async (req, res) => {
  res.status(200).json({ success: true, message: "Logout realizado (token deve ser descartado no cliente)" });
};

module.exports = endpoints;
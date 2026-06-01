const Utilizador = require("../models/user.model");
const endpoints = {};

endpoints.createUtilizador = async (req, res) => {
  const { nome, email, password, telefone } = req.body;
  try {
    const dados = await Utilizador.create({ nome, email, password, telefone });
    res.status(201).json({ status: "success", message: "Utilizador criado com sucesso.", data: dados });
  } catch (error) {
    res.status(400).json({ status: "error", message: "Erro ao criar utilizador.", details: error.message });
  }
};

endpoints.getAllUtilizadores = async (req, res) => {
  try {
    const dados = await Utilizador.findAll();
    res.status(200).json({ status: "success", message: "Lista de utilizadores.", data: dados });
  } catch (error) {
    res.status(500).json({ message: "Erro interno no servidor", error: error.message });
  }
};

endpoints.getUtilizadorById = async (req, res) => {
  const { id } = req.params;
  try {
    const dados = await Utilizador.findOne({ where: { id } });
    if (!dados) return res.status(404).json({ status: "error", message: "Utilizador não encontrado." });
    res.status(200).json({ status: "success", message: "Utilizador encontrado.", data: dados });
  } catch (error) {
    res.status(500).json({ message: "Erro interno no servidor", error: error.message });
  }
};

endpoints.updateUtilizador = async (req, res) => {
  const { id } = req.params;
  const { nome, email, password, telefone } = req.body;
  try {
    const dados = await Utilizador.update({ nome, email, password, telefone }, { where: { id } });
    res.status(200).json({ status: "success", message: "Utilizador atualizado.", data: dados });
  } catch (error) {
    res.status(500).json({ message: "Erro interno no servidor", error: error.message });
  }
};

endpoints.deleteUtilizador = async (req, res) => {
  const { id } = req.params;
  try {
    await Utilizador.destroy({ where: { id } });
    res.status(204).json({ status: "success", message: "Utilizador eliminado." });
  } catch (error) {
    res.status(500).json({ message: "Erro interno no servidor", error: error.message });
  }
};

module.exports = endpoints;
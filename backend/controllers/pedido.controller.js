const Pedido = require("../models/pedido.model");
const User = require("../models/user.model");
const Veiculo = require("../models/veiculo.model");

const endpoints = {};

endpoints.create = async (req, res) => {
  const { id_utilizador, id_veiculo, estado, descricao } = req.body;
  try {
    const dados = await Pedido.create({ id_utilizador, id_veiculo, estado, descricao });
    res.status(201).json({ status: "success", message: "Pedido criado com sucesso.", data: dados });
  } catch (error) {
    res.status(400).json({ status: "error", message: "Erro ao criar pedido.", details: error.message });
  }
};

endpoints.getAll = async (req, res) => {
  try {
    const dados = await Pedido.findAll({
      include: [
        { model: User, as: "utilizador", attributes: ['nome', 'email'] },
        { model: Veiculo, as: "veiculo", attributes: ['marca', 'modelo', 'matricula'] }
      ]
    });
    res.status(200).json({ status: "success", message: "Lista de pedidos.", data: dados });
  } catch (error) {
    res.status(500).json({ message: "Erro interno no servidor", error: error.message });
  }
};

endpoints.getById = async (req, res) => {
  const { id } = req.params;
  try {
    const dados = await Pedido.findOne({
      where: { id },
      include: [
        { model: User, as: "utilizador" },
        { model: Veiculo, as: "veiculo" }
      ]
    });
    if (!dados) return res.status(404).json({ status: "error", message: "Pedido não encontrado." });
    res.status(200).json({ status: "success", message: "Pedido encontrado.", data: dados });
  } catch (error) {
    res.status(500).json({ message: "Erro interno no servidor", error: error.message });
  }
};

endpoints.update = async (req, res) => {
  const { id } = req.params;
  const { id_utilizador, id_veiculo, estado, descricao } = req.body;
  try {
    const [updatedRows] = await Pedido.update({ id_utilizador, id_veiculo, estado, descricao }, { where: { id } });
    res.status(200).json({ status: "success", message: "Pedido atualizado.", data: updatedRows });
  } catch (error) {
    res.status(500).json({ message: "Erro interno no servidor", error: error.message });
  }
};

endpoints.delete = async (req, res) => {
  const { id } = req.params;
  try {
    await Pedido.destroy({ where: { id } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: "Erro interno no servidor", error: error.message });
  }
};

module.exports = endpoints;
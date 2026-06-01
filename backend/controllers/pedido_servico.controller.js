const PedidoServico = require("../models/pedidoServico.model")
const endpoints = {};

endpoints.create = async (req, res) => {
  const { id_pedido, id_servico, quantidade } = req.body;

  try {
    const dados = await PedidoServico.create({
      id_pedido,
      id_servico,
      quantidade,
    });

    res.status(201).json({
      status: "success",
      message: "Serviço adicionado ao pedido com sucesso.",
      data: dados,
    });
  } catch (error) {
  res.status(500).json({
   message: "Erro interno no servidor",
   error: error.message
});
  }
};

endpoints.getAll = async (req, res) => {
  try {
    const dados = await PedidoServico.findAll();

    res.status(200).json({
      status: "success",
      message: "Lista de serviços associados a pedidos.",
      data: dados,
    });
  } catch (error) {
    res.status(500).json({
   message: "Erro interno no servidor",
   error: error.message
});
  }
};

endpoints.getById = async (req, res) => {
  const { id } = req.params;

  try {
    const dados = await PedidoServico.findOne({
      where: { id },
    });

    res.status(200).json({
      status: "success",
      message: "Associação encontrada.",
      data: dados,
    });
  } catch (error) {
    res.status(500).json({
   message: "Erro interno no servidor",
   error: error.message
});
  }
};

endpoints.update = async (req, res) => {
  const { id } = req.params;
  const { id_pedido, id_servico, quantidade } = req.body;

  try {
    const dados = await PedidoServico.update(
      { id_pedido, id_servico, quantidade },
      { where: { id } }
    );

    res.status(200).json({
      status: "success",
      message: "Associação atualizada.",
      data: dados,
    });
  } catch (error) {
    res.status(500).json({
   message: "Erro interno no servidor",
   error: error.message
});
  }
};

endpoints.delete = async (req, res) => {
  const { id } = req.params;

  try {
    const dados = await PedidoServico.destroy({
      where: { id },
    });

    res.status(204).json({
      status: "success",
      message: "Associação eliminada.",
      data: dados,
    });
  } catch (error) {
    res.status(500).json({
   message: "Erro interno no servidor",
   error: error.message
});
  }
};

module.exports = endpoints;
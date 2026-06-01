const Pagamento = require("../models/pagamento.model");
const endpoints = {};

endpoints.createPagamento = async (req, res) => {
  const { id_pedido, valor, metodo, estado } = req.body;

  try {
    const dados = await Pagamento.create({
      id_pedido,
      valor,
      metodo,
      estado: estado || 'pendente' 
    });

    res.status(201).json({
      status: "success",
      message: "Pagamento criado com sucesso.",
      data: dados,
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: "Erro ao criar pagamento.",
      details: error.message,
    });
  }
};

endpoints.getAllPagamentos = async (req, res) => {
  try {
    const dados = await Pagamento.findAll({
      include: ["pedido"],
    });

    res.status(200).json({
      status: "success",
      message: "Lista de pagamentos.",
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
const Servico = require("../models/servico.model");

const endpoints = {};

endpoints.create = async (req, res) => {
  const { nome, descricao, preco } = req.body;

  try {
    const dados = await Servico.create({
      nome,
      descricao,
      preco,
    });

    res.status(201).json({
      status: "success",
      message: "Serviço criado com sucesso.",
      data: dados,
    });
  } catch (error) {
    res.status(400).json({ 
      status: "error",
      message: "Erro ao criar serviço.",
      details: error.message, 
    });
  }
};

endpoints.getAll = async (req, res) => {
  try {
    const dados = await Servico.findAll();

    res.status(200).json({
      status: "success",
      message: "Lista de serviços.",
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
    const dados = await Servico.findOne({
      where: { id },
    });

    if (!dados) {
      return res.status(404).json({
        status: "error",
        message: "Serviço não encontrado.",
      });
    }

    res.status(200).json({
      status: "success",
      message: "Serviço encontrado.",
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
  const { nome, descricao, preco } = req.body;

  try {
    const [updatedRows] = await Servico.update(
      { nome, descricao, preco },
      { where: { id } }
    );

    res.status(200).json({
      status: "success",
      message: "Serviço atualizado.",
      data: updatedRows,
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
    await Servico.destroy({
      where: { id },
    });

    res.status(204).send(); 
  } catch (error) {
    res.status(500).json({
   message: "Erro interno no servidor",
   error: error.message
});
  }
};

module.exports = endpoints;
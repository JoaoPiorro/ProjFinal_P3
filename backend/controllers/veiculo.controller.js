const Veiculo = require("../models/veiculo.model");
const Utilizador = require("../models/user.model");

const endpoints = {};

endpoints.createVeiculo = async (req, res) => {
  const { id_utilizador, marca, modelo, matricula } = req.body;

  try {
    const dados = await Veiculo.create({
      id_utilizador, 
      marca,
      modelo,
      matricula,
    });

    res.status(201).json({
      status: "success",
      message: "Veículo criado com sucesso.",
      data: dados,
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: "Erro ao criar veículo.",
      details: error.message,
    });
  }
};

endpoints.getAllVeiculos = async (req, res) => {
  try {
    const dados = await Veiculo.findAll({
      include: [{ model: Utilizador, as: "utilizador" }],
    });

    res.status(200).json({
      status: "success",
      message: "Lista de veículos.",
      data: dados,
    });
  } catch (error) {
   res.status(500).json({
   message: "Erro interno no servidor",
   error: error.message
});
  }
};

endpoints.getVeiculoById = async (req, res) => {
  const { id } = req.params;

  try {
    const dados = await Veiculo.findOne({
      where: { id },
      include: [{ model: Utilizador, as: "utilizador" }]
    });

    if (!dados) {
        return res.status(404).json({
            status: "error",
            message: "Veículo não encontrado.",
        });
    }

    res.status(200).json({
      status: "success",
      message: "Veículo encontrado.",
      data: dados,
    });
  } catch (error) {
    res.status(500).json({
   message: "Erro interno no servidor",
   error: error.message
});
  }
};

endpoints.updateVeiculo = async (req, res) => {
  const { id } = req.params;

  try {
    const [updated] = await Veiculo.update(req.body, {
      where: { id },
    });

    res.status(200).json({
      status: "success",
      message: "Veículo atualizado.",
      data: updated,
    });
  } catch (error) {
  res.status(500).json({
   message: "Erro interno no servidor",
   error: error.message
});
  }
};

endpoints.deleteVeiculo = async (req, res) => {
  const { id } = req.params;

  try {
    await Veiculo.destroy({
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

endpoints.getVeiculosByUserId = async (req, res) => {
  const { userId } = req.params; 

  try {
    const dados = await Veiculo.findAll({
      where: { id_utilizador: userId },
      include: [{ model: Utilizador, as: "utilizador", attributes: ['id', 'nome'] }]
    });

    res.status(200).json({
      status: "success",
      message: `Veículos do utilizador ${userId}`,
      data: dados,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Erro ao procurar veículos do utilizador",
      error: error.message
    });
  }
};

module.exports = endpoints;
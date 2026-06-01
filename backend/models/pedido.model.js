const sequelize = require("sequelize");
const db = require("../config/db-config");

const Pedido = db.define(
  "pedido",
  {
    id: {
      type: sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    descricao: { 
      type: sequelize.STRING,
    },
    id_utilizador: {
      type: sequelize.INTEGER,
    },
    id_veiculo: {
      type: sequelize.INTEGER,
    },
    estado: {
      type: sequelize.ENUM('pendente', 'em_progresso', 'concluido'), 
      defaultValue: 'pendente'
    },
  },
  {
    tableName: "pedidos",
    timestamps: true,
    freezeTableName: true,
  }
);

module.exports = Pedido;
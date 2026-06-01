const sequelize = require("sequelize");
const db = require("../config/db-config");

const PedidoServico = db.define(
  "pedido_servico",
  {
    id: {
      type: sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    id_pedido: {
      type: sequelize.INTEGER,
      allowNull: false,
    },
    id_servico: {
      type: sequelize.INTEGER,
      allowNull: false,
    },
    quantidade: {
      type: sequelize.INTEGER,
      defaultValue: 1,
    },
  },
  {
    tableName: "pedido_servico",
    timestamps: true,
    freezeTableName: true,
  }
);

module.exports = PedidoServico;
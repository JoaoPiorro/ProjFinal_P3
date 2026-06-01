const sequelize = require("sequelize");
const db = require("../config/db-config");

const Servico = db.define(
  "servico",
  {
    id: {
      type: sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nome: { 
      type: sequelize.STRING,
      allowNull: false,
    },
    descricao: {
      type: sequelize.TEXT,
    },
    preco: { 
      type: sequelize.DOUBLE, 
      allowNull: false,
    },
  },
  {
    tableName: "servicos",
    timestamps: true,
    freezeTableName: true,
  }
);

module.exports = Servico;
const sequelize = require("sequelize");
const db = require("../config/db-config");

const Veiculo = db.define(
  "veiculo",
  {
    id: {
      type: sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    marca: sequelize.STRING,
    modelo: sequelize.STRING,
    matricula: {
      type: sequelize.STRING,
      unique: true 
    },
    id_utilizador: { 
      type: sequelize.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "veiculos",
    timestamps: true,
    freezeTableName: true,
  }
);

module.exports = Veiculo;
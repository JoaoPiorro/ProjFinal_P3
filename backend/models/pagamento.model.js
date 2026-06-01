const sequelize = require("sequelize");
const db = require("../config/db-config");

const Pagamento = db.define(
  "pagamento",
  {
    id: {
      type: sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    valor: { 
      type: sequelize.DOUBLE,
      allowNull: false,
    },
    metodo: { 
      type: sequelize.ENUM('mbway', 'cartao', 'dinheiro'),
    },
    estado: { 
      type: sequelize.ENUM('pendente', 'pago'),
      defaultValue: 'pendente'
    },
    id_pedido: {
      type: sequelize.INTEGER,
    },
  },
  {
    tableName: "pagamentos",
    timestamps: true,
    freezeTableName: true,
  }
);

module.exports = Pagamento;
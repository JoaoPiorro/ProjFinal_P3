const User = require("./user.model");
const Veiculo = require("./veiculo.model");
const Pedido = require("./pedido.model");
const Servico = require("./servico.model");
const PedidoServico = require("./pedidoServico.model");
const Pagamento = require("./pagamento.model");

User.hasMany(Veiculo, { foreignKey: "id_utilizador", as: "veiculos" });
Veiculo.belongsTo(User, { foreignKey: "id_utilizador", as: "utilizador" });

User.hasMany(Pedido, { foreignKey: "id_utilizador", as: "pedidos" });
Pedido.belongsTo(User, { foreignKey: "id_utilizador", as: "utilizador" });

Veiculo.hasMany(Pedido, { foreignKey: "id_veiculo", as: "pedidos" });
Pedido.belongsTo(Veiculo, { foreignKey: "id_veiculo", as: "veiculo" });

Pedido.belongsToMany(Servico, {
  through: PedidoServico,
  foreignKey: "id_pedido",
  otherKey: "id_servico",
  as: "servicos",
});

Servico.belongsToMany(Pedido, {
  through: PedidoServico,
  foreignKey: "id_servico",
  otherKey: "id_pedido",
  as: "pedidos",
});

Pedido.hasOne(Pagamento, {
  foreignKey: "id_pedido",
  as: "pagamento",
});

Pagamento.belongsTo(Pedido, {
  foreignKey: "id_pedido",
  as: "pedido",
});

module.exports = {
  User,
  Veiculo,
  Pedido,
  Servico,
  PedidoServico,
  Pagamento,
};
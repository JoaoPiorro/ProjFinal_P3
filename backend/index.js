const express = require('express');
const app = express();
const cors = require('cors');
const sequelize = require("./config/db-config");
const pagamentoRoutes = require("./routes/pagamentos.route");
require("./models");

app.use(cors()); 

app.use(express.json());

const port = 5025;

app.set("port", process.env.PORT || port);

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.json({
        message: "API da Oficina Automóvel a funcionar"
    });
});

sequelize.sync()
    .then(() => {
        console.log("Base de dados ligada com sucesso");
    })
    .catch((error) => {
        console.error("Erro ao ligar à base de dados:", error);
    });

app.use("/api/v1/utilizadores", require("./routes/user.route"));
app.use("/api/v1/veiculos", require("./routes/veiculos.route"));
app.use("/api/v1/pedidos", require("./routes/pedidos.route"));
app.use("/api/v1/servicos", require("./routes/servicos.route"));
app.use("/api/v1/pagamentos", pagamentoRoutes);
app.use("/api/v1/auth", require("./routes/auth.route"));
app.use("/api/v1/pedido-servico", require("./routes/pedidoServico.route"));


app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: "Rota não encontrada"
    });
});

app.use((err, req, res, next) => {
    console.error(err);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Erro interno do servidor"
    });
});

app.listen(app.get("port"), () => {
    console.log(`Servidor a correr na porta ${app.get("port")}`);
});
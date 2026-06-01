import React, { useState, useEffect, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";
import veiculoService from "../../services/veiculo.service";
import servicoService from "../../services/servico.service";
import pedidoService from "../../services/pedido.service";
import pedidoServicoService from "../../services/pedido_servico.service";
import {
  Box, Button, TextField, Typography, Container, Paper,
  Snackbar, Alert, FormControl, InputLabel, Select, MenuItem,
  CircularProgress, Chip,
} from "@mui/material";

const SERVICOS_FALLBACK = [
  { id: 1,  nome: "Mudança de Óleo",            descricao: "Substituição de óleo sintético e filtro",                  preco: 45.50  },
  { id: 2,  nome: "Revisão Geral",              descricao: "Verificação completa do estado geral do veículo",           preco: 120.00 },
  { id: 3,  nome: "Troca de Travões",           descricao: "Substituição das pastilhas e discos de travão",             preco: 90.00  },
  { id: 4,  nome: "Alinhamento e Equilibragem", descricao: "Alinhamento de direção e equilibragem das 4 rodas",         preco: 35.00  },
  { id: 5,  nome: "Ar Condicionado",            descricao: "Carga de gás e revisão do sistema de A/C",                  preco: 60.00  },
  { id: 6,  nome: "Diagnóstico Eletrónico",     descricao: "Leitura e limpeza de erros OBD-II",                         preco: 25.00  },
  { id: 7,  nome: "Troca de Pneus",             descricao: "Montagem e balanceamento de 4 pneus (mão de obra)",         preco: 50.00  },
  { id: 8,  nome: "Inspeção Periódica (IPO)",   descricao: "Preparação do veículo e acompanhamento à inspeção",         preco: 40.00  },
  { id: 9,  nome: "Troca de Bateria",           descricao: "Substituição da bateria do veículo",                        preco: 80.00  },
  { id: 10, nome: "Troca de Correia de Distribuição", descricao: "Substituição da correia de distribuição e tensor",    preco: 200.00 },
  { id: 11, nome: "Substituição de Amortecedores", descricao: "Troca de amortecedores dianteiros ou traseiros",         preco: 160.00 },
  { id: 12, nome: "Limpeza do Sistema de Injeção", descricao: "Limpeza de injetores e sistema de alimentação",          preco: 55.00  },
];

const PedidoForm = () => {
  const location = useLocation();
  const preselectedServicoId = location.state?.servicoId ?? "";

  const [veiculos, setVeiculos]       = useState([]);
  const [servicos, setServicos]       = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [pedido, setPedido]           = useState({
    id_veiculo: "",
    id_servico: preselectedServicoId,
    descricao: "",
  });
  const [saving, setSaving]   = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError]     = useState("");
  const nav                   = useNavigate();
  const { token, user }       = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [todosVeiculos, todosServicos] = await Promise.all([
          veiculoService.getAll(token),
          servicoService.getAll(token),
        ]);
        setVeiculos(todosVeiculos.filter((v) => v.id_utilizador === user?.id));
        setServicos(todosServicos && todosServicos.length > 0 ? todosServicos : SERVICOS_FALLBACK);
      } catch {
        setServicos(SERVICOS_FALLBACK);
        setError("Não foi possível ligar à API — a usar catálogo local.");
      } finally {
        setLoadingData(false);
      }
    };
    if (token) fetchData();
  }, [token, user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!pedido.id_veiculo) {
      setError("Por favor selecione um veículo.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const novoPedido = await pedidoService.create(
        {
          id_utilizador: user.id,
          id_veiculo:    pedido.id_veiculo,
          descricao:     pedido.descricao,
          estado:        "pendente",
        },
        token
      );
      if (pedido.id_servico) {
        await pedidoServicoService.create(
          {
            id_pedido:  novoPedido.id,
            id_servico: pedido.id_servico,
            quantidade: 1,
          },
          token
        );
      }

      setSuccess(true);
      setTimeout(() => nav("/pedidos"), 1500);
    } catch (err) {
      setError(err.response?.data?.message ?? "Erro ao submeter pedido. Tente novamente.");
    } finally {
      setSaving(false);
    }
  };

  const servicoSelecionado = servicos.find(
    (s) => s.id === pedido.id_servico || s.id === Number(pedido.id_servico)
  );

  if (loadingData) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container component="main" maxWidth="sm">
      <Paper elevation={3} sx={{ mt: { xs: 2, md: 4 }, p: { xs: 2, md: 4 }, borderRadius: 3 }}>
        <Typography component="h1" variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
          Novo Pedido de Serviço
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>

          {/* Veículo */}
          <FormControl fullWidth required>
            <InputLabel id="veiculo-label">Veículo</InputLabel>
            <Select
              labelId="veiculo-label"
              value={pedido.id_veiculo}
              label="Veículo"
              onChange={(e) => setPedido({ ...pedido, id_veiculo: e.target.value })}
            >
              {veiculos.length === 0 && (
                <MenuItem disabled value="">Não tem veículos registados</MenuItem>
              )}
              {veiculos.map((v) => (
                <MenuItem key={v.id} value={v.id}>
                  {v.marca} {v.modelo} — {v.matricula}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel id="servico-label">Serviço Pretendido</InputLabel>
            <Select
              labelId="servico-label"
              value={pedido.id_servico}
              label="Serviço Pretendido"
              onChange={(e) => setPedido({ ...pedido, id_servico: e.target.value })}
            >
              <MenuItem value="">— Nenhum / Outro (descreva abaixo) —</MenuItem>
              {servicos.map((s) => (
                <MenuItem key={s.id} value={s.id}>
                  {s.nome} —{" "}
                  <Chip
                    label={`${Number(s.preco).toFixed(2)} €`}
                    size="small"
                    color="success"
                    variant="outlined"
                    sx={{ ml: 1 }}
                  />
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          {servicoSelecionado && (
            <Alert severity="info" variant="outlined">
              <strong>{servicoSelecionado.nome}</strong>: {servicoSelecionado.descricao}
              <br />
              Preço estimado:{" "}
              <strong>{Number(servicoSelecionado.preco).toFixed(2)} €</strong>
            </Alert>
          )}
          <TextField
            label="Descrição / Sintomas"
            name="descricao"
            value={pedido.descricao}
            onChange={(e) => setPedido({ ...pedido, descricao: e.target.value })}
            multiline
            rows={3}
            fullWidth
            placeholder="Ex: O carro faz barulho ao travar..."
          />

          <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
            <Button
              type="submit"
              variant="contained"
              disabled={saving}
              sx={{ flex: 1, bgcolor: "#1a1a2e", "&:hover": { bgcolor: "#16213e" } }}
            >
              {saving ? <CircularProgress size={22} color="inherit" /> : "Submeter Pedido"}
            </Button>
            <Button
              variant="outlined"
              onClick={() => nav("/pedidos")}
              sx={{ flex: 1 }}
              disabled={saving}
            >
              Cancelar
            </Button>
          </Box>
        </Box>
      </Paper>

      <Snackbar
        open={success}
        autoHideDuration={2000}
        onClose={() => setSuccess(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="success" sx={{ width: "100%" }}>
          Pedido submetido com sucesso!
        </Alert>
      </Snackbar>
      <Snackbar
        open={!!error}
        autoHideDuration={4000}
        onClose={() => setError("")}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="error" sx={{ width: "100%" }}>{error}</Alert>
      </Snackbar>
    </Container>
  );
};

export default PedidoForm;

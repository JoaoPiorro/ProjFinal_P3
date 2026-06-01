import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import pedidoService from "../../services/pedido.service";
import { DataGrid } from "@mui/x-data-grid";
import {
  Box, Typography, Chip, Stack, Grid, Card, CardContent,
  Snackbar, Alert, FormControl, InputLabel, Select, MenuItem,
  Button, CircularProgress
} from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import AssignmentIcon from "@mui/icons-material/Assignment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CustomModal from "../CustomModal/CustomModal";

const estadoCor = { pendente: "warning", em_progresso: "info", concluido: "success" };
const estadoLabel = { pendente: "Pendente", em_progresso: "Em Progresso", concluido: "Concluído" };
const estadoOpcoes = ["pendente", "em_progresso", "concluido"];

const AdminDashboard = () => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPedido, setSelectedPedido] = useState(null);
  const [novoEstado, setNovoEstado] = useState("");
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchPedidos = async () => {
      try {
        setLoading(true);
        const data = await pedidoService.getAll(token);
        setPedidos(data);
      } catch {
        setError("Erro ao carregar dados. Tente novamente.");
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchPedidos();
  }, [token]);

  // Calcula estatísticas dinamicamente a partir dos pedidos reais
  const stats = {
    totalPedidos: pedidos.length,
    pendentes: pedidos.filter((p) => p.estado === "pendente").length,
    emProgresso: pedidos.filter((p) => p.estado === "em_progresso").length,
    concluidos: pedidos.filter((p) => p.estado === "concluido").length,
  };

  const handleUpdateEstado = async () => {
    if (!selectedPedido || !novoEstado) return;
    try {
      await pedidoService.update(selectedPedido.id, { estado: novoEstado }, token);
      setPedidos((prev) =>
        prev.map((p) => (p.id === selectedPedido.id ? { ...p, estado: novoEstado } : p))
      );
      setSuccess(`Estado do Pedido #${selectedPedido.id} atualizado com sucesso!`);
    } catch {
      setError("Erro ao atualizar estado. Tente novamente.");
    } finally {
      setModalOpen(false);
    }
  };

  const columns = [
    { field: "id", headerName: "ID", width: 70 },
    {
      field: "utilizador",
      headerName: "Cliente",
      flex: 1,
      minWidth: 140,
      valueGetter: (value) => value?.nome ?? "—",
    },
    {
      field: "veiculo",
      headerName: "Veículo",
      flex: 1,
      minWidth: 160,
      valueGetter: (value) => value ? `${value.marca} ${value.modelo}` : "—",
    },
    { field: "descricao", headerName: "Descrição", flex: 2, minWidth: 180 },
    {
      field: "estado",
      headerName: "Estado",
      width: 160,
      renderCell: (params) => (
        <Chip
          label={estadoLabel[params.value] || params.value}
          color={estadoCor[params.value] || "default"}
          size="small"
        />
      ),
    },
    {
      field: "createdAt",
      headerName: "Data",
      width: 120,
      valueGetter: (value) => value ? new Date(value).toLocaleDateString("pt-PT") : "—",
    },
    {
      field: "actions",
      headerName: "Ações",
      width: 150,
      sortable: false,
      renderCell: (params) => (
        <Button
          variant="contained"
          size="small"
          aria-label={`Atualizar estado do pedido ${params.row.id}`}
          sx={{ bgcolor: "#1a1a2e", "&:hover": { bgcolor: "#16213e" } }}
          onClick={() => {
            setSelectedPedido(params.row);
            setNovoEstado(params.row.estado || "pendente");
            setModalOpen(true);
          }}
        >
          Atualizar
        </Button>
      ),
    },
  ];

  const statCards = [
    { label: "Total Pedidos",      value: stats.totalPedidos,  icon: <AssignmentIcon />,    color: "#1a1a2e" },
    { label: "Pendentes",          value: stats.pendentes,     icon: <DirectionsCarIcon />, color: "#ed6c02" },
    { label: "Em Progresso",       value: stats.emProgresso,   icon: <PeopleIcon />,        color: "#0288d1" },
    { label: "Concluídos",         value: stats.concluidos,    icon: <CheckCircleIcon />,   color: "#2e7d32" },
  ];

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
        Painel de Administração
      </Typography>

      {/* Cards de estatísticas calculadas em tempo real */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {statCards.map((c) => (
          <Grid item xs={12} sm={6} md={3} key={c.label}>
            <Card elevation={2} sx={{ borderRadius: 3, borderLeft: `6px solid ${c.color}` }}>
              <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ color: c.color }}>{c.icon}</Box>
                <Box>
                  <Typography variant="h4" fontWeight={700}>{c.value}</Typography>
                  <Typography variant="body2" color="text.secondary">{c.label}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ width: "100%", bgcolor: "background.paper", borderRadius: 2, overflow: "hidden" }}>
        <DataGrid
          rows={pedidos}
          columns={columns}
          getRowId={(r) => r.id}
          initialState={{ pagination: { paginationModel: { page: 0, pageSize: 10 } } }}
          pageSizeOptions={[5, 10, 25]}
          autoHeight
          aria-label="Tabela de todos os pedidos — painel de administração"
          slots={{
            noRowsOverlay: () => (
              <Stack height="100%" alignItems="center" justifyContent="center">
                Não existem pedidos.
              </Stack>
            ),
          }}
        />
      </Box>

      <CustomModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        type="info"
        title={`Atualizar Pedido #${selectedPedido?.id}`}
        text={
          <FormControl fullWidth sx={{ mt: 1 }}>
            <InputLabel>Novo Estado</InputLabel>
            <Select
              value={novoEstado}
              label="Novo Estado"
              onChange={(e) => setNovoEstado(e.target.value)}
            >
              {estadoOpcoes.map((op) => (
                <MenuItem key={op} value={op}>{estadoLabel[op]}</MenuItem>
              ))}
            </Select>
          </FormControl>
        }
        buttonType="yesno"
        onYes={handleUpdateEstado}
        onNo={() => setModalOpen(false)}
      />

      <Snackbar open={!!success} autoHideDuration={3000} onClose={() => setSuccess("")}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}>
        <Alert severity="success" sx={{ width: "100%" }}>{success}</Alert>
      </Snackbar>
      <Snackbar open={!!error} autoHideDuration={5000} onClose={() => setError("")}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}>
        <Alert severity="error" sx={{ width: "100%" }}>{error}</Alert>
      </Snackbar>
    </>
  );
};

export default AdminDashboard;
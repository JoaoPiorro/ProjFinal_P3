import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";
import pedidoService from "../../services/pedido.service";
import { DataGrid } from "@mui/x-data-grid";
import { Button, Box, Snackbar, Alert, Typography, Chip, Stack, CircularProgress } from "@mui/material";
import CustomModal from "../CustomModal/CustomModal";

const estadoCor = {
  pendente: "warning",
  em_progresso: "info",
  concluido: "success",
};

const estadoLabel = {
  pendente: "Pendente",
  em_progresso: "Em Progresso",
  concluido: "Concluído",
};

const SemRegistos = () => (
  <Stack height="100%" alignItems="center" justifyContent="center">
    Não existem pedidos registados.
  </Stack>
);

const PedidosTable = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const nav = useNavigate();
  const { token, user } = useContext(AuthContext);

  useEffect(() => {
    const fetchPedidos = async () => {
      try {
        setLoading(true);
        const data = await pedidoService.getAll(token);
        const meusPedidos = data.filter((p) => p.id_utilizador === user?.id);
        setRows(meusPedidos);
      } catch {
        setError("Erro ao carregar pedidos. Tente novamente.");
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchPedidos();
  }, [token, user]);

  const columns = [
    { field: "id", headerName: "ID", width: 70 },
    {
      field: "veiculo",
      headerName: "Veículo",
      flex: 1,
      minWidth: 160,
      valueGetter: (value) => value ? `${value.marca} ${value.modelo}` : "—",
    },
    {
      field: "matricula",
      headerName: "Matrícula",
      width: 130,
      valueGetter: (value, row) => row.veiculo?.matricula || "—",
    },
    { field: "descricao", headerName: "Descrição", flex: 2, minWidth: 180 },
    {
      field: "estado",
      headerName: "Estado",
      width: 150,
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
      width: 140,
      sortable: false,
      renderCell: (params) => (
        <Button
          variant="contained"
          color="error"
          size="small"
          disabled={params.row.estado === "concluido"}
          aria-label={`Cancelar pedido ${params.row.id}`}
          onClick={() => { setToDelete(params.row.id); setModalOpen(true); }}
        >
          Cancelar
        </Button>
      ),
    },
  ];

  const handleDelete = async (id) => {
    try {
      await pedidoService.delete(id, token);
      setRows((prev) => prev.filter((r) => r.id !== id));
      setSuccess("Pedido cancelado com sucesso!");
    } catch {
      setError("Erro ao cancelar pedido. Tente novamente.");
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Typography variant="h5" fontWeight={600}>Os Meus Pedidos</Typography>
        <Button
          variant="contained"
          onClick={() => nav("/pedidos/criar")}
          sx={{ bgcolor: "#1a1a2e", "&:hover": { bgcolor: "#16213e" } }}
        >
          + Novo Pedido
        </Button>
      </Box>

      <Box sx={{ width: "100%", bgcolor: "background.paper", borderRadius: 2, overflow: "hidden" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          getRowId={(r) => r.id}
          initialState={{ pagination: { paginationModel: { page: 0, pageSize: 10 } } }}
          pageSizeOptions={[5, 10, 25]}
          autoHeight
          slots={{ noRowsOverlay: SemRegistos }}
          aria-label="Lista de pedidos do utilizador"
        />
      </Box>

      <Snackbar open={!!success} autoHideDuration={3000} onClose={() => setSuccess("")}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}>
        <Alert severity="success" sx={{ width: "100%" }}>{success}</Alert>
      </Snackbar>
      <Snackbar open={!!error} autoHideDuration={5000} onClose={() => setError("")}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}>
        <Alert severity="error" sx={{ width: "100%" }}>{error}</Alert>
      </Snackbar>

      <CustomModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        type="warning"
        title="Cancelar Pedido"
        text="Tem a certeza que pretende cancelar este pedido? Esta ação não pode ser desfeita."
        buttonType="yesno"
        onYes={() => { handleDelete(toDelete); setModalOpen(false); }}
        onNo={() => setModalOpen(false)}
      />
    </>
  );
};

export default PedidosTable;
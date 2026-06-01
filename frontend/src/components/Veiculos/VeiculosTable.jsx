import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";
import veiculoService from "../../services/veiculo.service";
import { DataGrid } from "@mui/x-data-grid";
import { Button, Box, Snackbar, Alert, Typography, Stack, CircularProgress } from "@mui/material";
import CustomModal from "../CustomModal/CustomModal";

const SemRegistos = () => (
  <Stack height="100%" alignItems="center" justifyContent="center">
    Não existem veículos registados.
  </Stack>
);

const VeiculosTable = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const nav = useNavigate();
  const { token } = useContext(AuthContext);
  useEffect(() => {
    const fetchVeiculos = async () => {
      try {
        setLoading(true);
        const data = await veiculoService.getAll(token);
        setRows(data);
      } catch {
        setError("Erro ao carregar veículos. Tente novamente.");
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchVeiculos();
  }, [token]);

  const columns = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "marca", headerName: "Marca", flex: 1, minWidth: 120 },
    { field: "modelo", headerName: "Modelo", flex: 1, minWidth: 120 },
    { field: "matricula", headerName: "Matrícula", flex: 1, minWidth: 130 },
    {
      field: "createdAt",
      headerName: "Registado em",
      width: 140,
      valueGetter: (value) =>
        value ? new Date(value).toLocaleDateString("pt-PT") : "—",
    },
    {
      field: "actions",
      headerName: "Ações",
      width: 220,
      sortable: false,
      renderCell: (params) => (
        <>
          <Button
            variant="contained"
            size="small"
            sx={{ mr: 1 }}
            aria-label={`Editar veículo ${params.row.marca} ${params.row.modelo}`}
            onClick={() => nav(`/veiculos/editar/${params.row.id}`)}
          >
            Editar
          </Button>
          <Button
            variant="contained"
            color="error"
            size="small"
            aria-label={`Apagar veículo ${params.row.marca} ${params.row.modelo}`}
            onClick={() => { setToDelete(params.row.id); setModalOpen(true); }}
          >
            Apagar
          </Button>
        </>
      ),
    },
  ];

  const handleDelete = async (id) => {
    try {
      await veiculoService.delete(id, token);
      setRows((prev) => prev.filter((r) => r.id !== id));
      setSuccess("Veículo eliminado com sucesso!");
    } catch {
      setError("Erro ao eliminar veículo. Tente novamente.");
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
        <Typography variant="h5" fontWeight={600}>Os Meus Veículos</Typography>
        <Button
          variant="contained"
          onClick={() => nav("/veiculos/criar")}
          sx={{ bgcolor: "#1a1a2e", "&:hover": { bgcolor: "#16213e" } }}
        >
          + Novo Veículo
        </Button>
      </Box>

      <Box sx={{ width: "100%", bgcolor: "background.paper", borderRadius: 2, overflow: "hidden" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          getRowId={(r) => r.id}
          initialState={{ pagination: { paginationModel: { page: 0, pageSize: 10 } } }}
          pageSizeOptions={[5, 10, 25]}
          checkboxSelection
          autoHeight
          slots={{ noRowsOverlay: SemRegistos }}
          aria-label="Lista de veículos do utilizador"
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
        title="Eliminar Veículo"
        text="Tem a certeza que pretende apagar este veículo?"
        buttonType="yesno"
        onYes={() => { handleDelete(toDelete); setModalOpen(false); }}
        onNo={() => setModalOpen(false)}
      />
    </>
  );
};

export default VeiculosTable;
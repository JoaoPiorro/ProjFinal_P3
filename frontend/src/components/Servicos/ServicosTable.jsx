import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";
import servicoService from "../../services/servico.service";
import { DataGrid } from "@mui/x-data-grid";
import {
  Box, Typography, Stack, Chip, Snackbar, Alert,
  Button, CircularProgress,
} from "@mui/material";

const SERVICOS_FALLBACK = [
  { id: 1,  nome: "Mudança de Óleo",            descricao: "Substituição de óleo sintético e filtro",                 preco: 45.50  },
  { id: 2,  nome: "Revisão Completa",            descricao: "Revisão geral do veículo — 30 pontos de inspeção",       preco: 120.00 },
  { id: 3,  nome: "Substituição de Travões",     descricao: "Troca de pastilhas e discos de travão (eixo dianteiro)", preco: 180.00 },
  { id: 4,  nome: "Alinhamento e Equilibragem",  descricao: "Alinhamento de direção e equilibragem das 4 rodas",      preco: 35.00  },
  { id: 5,  nome: "Ar Condicionado",             descricao: "Carga de gás e revisão do sistema de A/C",               preco: 60.00  },
  { id: 6,  nome: "Diagnóstico Eletrónico",      descricao: "Leitura e limpeza de erros OBD-II",                      preco: 25.00  },
  { id: 7,  nome: "Substituição de Pneus",       descricao: "Montagem e balanceamento de 4 pneus (mão de obra)",      preco: 200.00 },
  { id: 8,  nome: "Inspeção Periódica (IPO)",    descricao: "Preparação do veículo e acompanhamento à IPO",           preco: 40.00  },
];

const SemRegistos = () => (
  <Stack height="100%" alignItems="center" justifyContent="center">
    Não existem serviços disponíveis.
  </Stack>
);

const ServicosTable = () => {
  const [rows, setRows]       = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");
  const nav                   = useNavigate();
  const { token }             = useContext(AuthContext);

  useEffect(() => {
    const fetchServicos = async () => {
      try {
        setLoading(true);
        const data = await servicoService.getAll(token);
        // Se a API devolver lista vazia usa o fallback local
        setRows(data && data.length > 0 ? data : SERVICOS_FALLBACK);
      } catch {
        // Em caso de erro de rede também usa o fallback
        setRows(SERVICOS_FALLBACK);
        setError("Não foi possível ligar à API — a mostrar catálogo local.");
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchServicos();
  }, [token]);

  const columns = [
    { field: "id",       headerName: "ID",         width: 70 },
    { field: "nome",     headerName: "Serviço",    flex: 1, minWidth: 180 },
    { field: "descricao",headerName: "Descrição",  flex: 2, minWidth: 220 },
    {
      field: "preco",
      headerName: "Preço (€)",
      width: 140,
      renderCell: (params) => (
        <Chip
          label={`${Number(params.value).toFixed(2)} €`}
          color="success"
          variant="outlined"
          size="small"
        />
      ),
    },
    {
      field: "actions",
      headerName: "Solicitar",
      width: 150,
      sortable: false,
      renderCell: (params) => (
        <Button
          variant="contained"
          size="small"
          aria-label={`Solicitar o serviço ${params.row.nome}`}
          sx={{ bgcolor: "#1a1a2e", "&:hover": { bgcolor: "#16213e" } }}
          onClick={() =>
            nav("/pedidos/criar", { state: { servicoId: params.row.id, servicoNome: params.row.nome } })
          }
        >
          Solicitar
        </Button>
      ),
    },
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
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Typography variant="h5" fontWeight={600}>
          Tabela de Serviços e Preçário
        </Typography>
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
          aria-label="Tabela de serviços disponíveis"
        />
      </Box>

      <Snackbar
        open={!!error}
        autoHideDuration={6000}
        onClose={() => setError("")}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="warning" sx={{ width: "100%" }}>{error}</Alert>
      </Snackbar>
    </>
  );
};

export default ServicosTable;
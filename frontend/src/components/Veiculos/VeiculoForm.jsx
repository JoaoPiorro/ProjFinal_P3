import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";
import veiculoService from "../../services/veiculo.service";
import {
  Box, Button, TextField, Typography, Container,
  Paper, Snackbar, Alert, CircularProgress
} from "@mui/material";

const VeiculoForm = () => {
  const { id } = useParams();
  const [veiculo, setVeiculo] = useState({ marca: "", modelo: "", matricula: "" });
  const [loading, setLoading] = useState(!!id); 
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const nav = useNavigate();
  const { token, user } = useContext(AuthContext);

  useEffect(() => {
    if (!id) return;
    const fetchVeiculo = async () => {
      try {
        const data = await veiculoService.getById(id, token);
        setVeiculo({ marca: data.marca, modelo: data.modelo, matricula: data.matricula });
      } catch {
        setError("Veículo não encontrado.");
      } finally {
        setLoading(false);
      }
    };
    fetchVeiculo();
  }, [id, token]);

  const handleChange = (e) => setVeiculo({ ...veiculo, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (id) {
        await veiculoService.update(id, veiculo, token);
      } else {
        await veiculoService.create({ ...veiculo, id_utilizador: user.id }, token);
      }
      setSuccess(true);
      setTimeout(() => nav("/veiculos"), 1500);
    } catch (err) {
      setError(err.response?.data?.message ?? "Erro ao guardar veículo. Tente novamente.");
    } finally {
      setSaving(false);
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
    <Container component="main" maxWidth="sm">
      <Paper elevation={3} sx={{ mt: { xs: 2, md: 4 }, p: { xs: 2, md: 4 }, borderRadius: 3 }}>
        <Typography component="h1" variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
          {id ? "Editar Veículo" : "Registar Novo Veículo"}
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField label="Marca" name="marca" value={veiculo.marca ?? ""} onChange={handleChange} required fullWidth />
          <TextField label="Modelo" name="modelo" value={veiculo.modelo ?? ""} onChange={handleChange} required fullWidth />
          <TextField label="Matrícula" name="matricula" value={veiculo.matricula ?? ""} onChange={handleChange} required fullWidth
            helperText="Ex: AB-12-CD" />
          <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
            <Button
              type="submit"
              variant="contained"
              disabled={saving}
              sx={{ flex: 1, bgcolor: "#1a1a2e", "&:hover": { bgcolor: "#16213e" } }}
            >
              {saving ? <CircularProgress size={22} color="inherit" /> : (id ? "Guardar Alterações" : "Registar Veículo")}
            </Button>
            <Button variant="outlined" onClick={() => nav("/veiculos")} sx={{ flex: 1 }} disabled={saving}>
              Cancelar
            </Button>
          </Box>
        </Box>
      </Paper>

      <Snackbar open={success} autoHideDuration={2000} onClose={() => setSuccess(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}>
        <Alert severity="success" sx={{ width: "100%" }}>
          {id ? "Veículo atualizado com sucesso!" : "Veículo registado com sucesso!"}
        </Alert>
      </Snackbar>
      <Snackbar open={!!error} autoHideDuration={4000} onClose={() => setError("")}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}>
        <Alert severity="error" sx={{ width: "100%" }}>{error}</Alert>
      </Snackbar>
    </Container>
  );
};

export default VeiculoForm;
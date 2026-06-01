import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import userService from "../../services/user.service";
import {
  Box, Button, TextField, Typography, Container, Paper,
  Snackbar, Alert, Avatar, Divider, Chip, CircularProgress
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";

const Perfil = () => {
  const { user, setUser, token } = useContext(AuthContext);
  const [form, setForm] = useState({ nome: "", email: "", telefone: "" });
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      setForm({
        nome: user.nome || "",
        email: user.email || "",
        telefone: user.telefone || "",
      });
    }
  }, [user]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      // PUT /utilizadores/:id — envia apenas os campos editáveis
      const updated = await userService.update(user.id, {
        nome: form.nome,
        telefone: form.telefone,
      }, token);

      // Atualiza o utilizador no contexto e no localStorage
      const updatedUser = { ...user, nome: form.nome, telefone: form.telefone, ...updated };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));

      setSuccess("Perfil atualizado com sucesso!");
    } catch (err) {
      setError(err.response?.data?.message ?? "Erro ao atualizar perfil. Tente novamente.");
    } finally {
      setSaving(false);
    }
  };

  const inicial = form.nome?.charAt(0).toUpperCase() || "U";

  return (
    <Container component="main" maxWidth="sm">
      <Paper elevation={3} sx={{ mt: { xs: 2, md: 4 }, p: { xs: 2, md: 4 }, borderRadius: 3 }}>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mb: 3 }}>
          <Avatar sx={{ bgcolor: "#1a1a2e", width: 80, height: 80, fontSize: "2.2rem", mb: 1.5 }}>
            {inicial}
          </Avatar>
          <Typography variant="h5" fontWeight={600}>{form.nome || "Utilizador"}</Typography>
          <Chip label="Cliente" size="small" sx={{ mt: 0.5, bgcolor: "#e8f4fd", color: "#1a1a2e" }} />
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2, color: "text.secondary" }}>
          Informações da Conta
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            label="Nome Completo"
            name="nome"
            value={form.nome}
            onChange={handleChange}
            fullWidth
            required
            inputProps={{ "aria-required": "true" }}
            InputProps={{ startAdornment: <PersonIcon sx={{ mr: 1, color: "text.secondary" }} /> }}
          />
          <TextField
            label="Email"
            name="email"
            value={form.email}
            fullWidth
            disabled
            helperText="O email não pode ser alterado."
            InputProps={{ startAdornment: <EmailIcon sx={{ mr: 1, color: "text.secondary" }} /> }}
            sx={{ "& .MuiInputBase-root": { bgcolor: "#f5f5f5" } }}
          />
          <TextField
            label="Telefone"
            name="telefone"
            value={form.telefone}
            onChange={handleChange}
            fullWidth
            InputProps={{ startAdornment: <PhoneIcon sx={{ mr: 1, color: "text.secondary" }} /> }}
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={saving}
            sx={{ mt: 1, py: 1.5, fontWeight: 600, bgcolor: "#1a1a2e", "&:hover": { bgcolor: "#16213e" } }}
          >
            {saving ? <CircularProgress size={22} color="inherit" /> : "Guardar Alterações"}
          </Button>
        </Box>
      </Paper>

      <Snackbar open={!!success} autoHideDuration={3000} onClose={() => setSuccess("")}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}>
        <Alert severity="success" sx={{ width: "100%" }}>{success}</Alert>
      </Snackbar>
      <Snackbar open={!!error} autoHideDuration={4000} onClose={() => setError("")}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}>
        <Alert severity="error" sx={{ width: "100%" }}>{error}</Alert>
      </Snackbar>
    </Container>
  );
};

export default Perfil;
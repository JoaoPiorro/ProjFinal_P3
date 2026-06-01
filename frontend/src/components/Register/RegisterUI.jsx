import React, { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import AuthService from "../../services/auth.service";
import {
  Box, Button, TextField, Typography, Container,
  Snackbar, Alert, Link, CssBaseline
} from "@mui/material";

const RegisterUI = () => {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [telefone, setTelefone] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const nav = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await AuthService.register(nome, email, password, telefone);
      if (res.success) {
        setSuccess(true);
        setTimeout(() => nav("/"), 3000);
      } else {
        setError(res.message || "Erro ao criar conta.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Erro na ligação ao servidor.");
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <CssBaseline />
      <Box
        sx={{
          mt: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: "#fff",
          borderRadius: 3,
          boxShadow: 3,
          padding: 4,
        }}
      >
        <Typography component="h1" variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
          Criar Conta
        </Typography>
        <Box component="form" onSubmit={handleRegister} sx={{ mt: 1, width: "100%" }}>
          <TextField
            margin="normal"
            required
            fullWidth
            label="Nome Completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            autoFocus
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
          />
          <TextField
            margin="normal"
            fullWidth
            label="Telefone (opcional)"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2, py: 1.5, fontWeight: 600, bgcolor: "#1a1a2e", "&:hover": { bgcolor: "#16213e" } }}
          >
            Registar
          </Button>
          <Box sx={{ textAlign: "center" }}>
            <Link
              component={RouterLink}
              to="/"
              variant="body2"
              sx={{ textDecoration: "none", "&:hover": { textDecoration: "underline" } }}
            >
              Já tens conta? Entra aqui
            </Link>
          </Box>
        </Box>
      </Box>

      <Snackbar
        open={success}
        autoHideDuration={3000}
        onClose={() => setSuccess(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="success" sx={{ width: "100%" }}>
          Conta criada com sucesso! A redirecionar para o login...
        </Alert>
      </Snackbar>

      <Snackbar
        open={!!error}
        autoHideDuration={5000}
        onClose={() => setError("")}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="error" sx={{ width: "100%" }}>
          {error}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default RegisterUI;

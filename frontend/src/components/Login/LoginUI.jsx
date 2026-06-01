import React, { useState, useContext, useEffect } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";

import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import Link from "@mui/material/Link";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Stack from "@mui/material/Stack";
import CircularProgress from "@mui/material/CircularProgress";
import BuildIcon from "@mui/icons-material/Build";

const LoginUI = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [load, setLoad] = useState(false);
  const [message, setMessage] = useState("");

  const nav = useNavigate();
  const { login, token } = useContext(AuthContext);

  async function handleLogin(e) {
    e.preventDefault();
    setMessage("");
    setLoad(true);
    try {
      await login(email, password);
    } catch {
      setMessage("Credenciais inválidas. Verifique o email e a password.");
    } finally {
      setLoad(false);
    }
  }

  useEffect(() => {
    if (token) {
      nav("/home");
    }
  }, [token, nav]);

  return (
    <Container component="main" maxWidth="xs">
      <CssBaseline />
      <Box
        sx={{
          marginTop: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: "#fff",
          borderRadius: 3,
          boxShadow: 3,
          padding: 4,
        }}
      >
        <Stack sx={{ width: "100%" }} spacing={2}>
          {message && (
            <Alert severity="error" variant="filled">
              <AlertTitle>Ocorreu um erro</AlertTitle>
              <strong>{message}</strong>
            </Alert>
          )}
        </Stack>

        <Avatar sx={{ m: 1, bgcolor: "#1a1a2e", width: 56, height: 56 }}>
          <BuildIcon />
        </Avatar>
        <Typography component="h1" variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
          Oficina ProP3
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Área de Clientes
        </Typography>

        <Box component="form" onSubmit={handleLogin} noValidate sx={{ mt: 1, width: "100%" }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            type="email"
            label="Email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoFocus
            sx={{ "& .MuiInputBase-root": { borderRadius: 2 } }}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Password"
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            sx={{ "& .MuiInputBase-root": { borderRadius: 2 } }}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              mb: 2,
              py: 1.5,
              fontWeight: 600,
              borderRadius: 2,
              fontSize: "1rem",
              boxShadow: 2,
              bgcolor: "#1a1a2e",
              "&:hover": { bgcolor: "#16213e" },
            }}
            disabled={load}
            aria-label="Entrar"
          >
            {load ? <CircularProgress size={24} color="inherit" /> : "Entrar"}
          </Button>

          <Box sx={{ textAlign: "center" }}>
            <Link
              component={RouterLink}
              to="/register"
              variant="body2"
              sx={{
                textDecoration: "none",
                color: "primary.main",
                fontWeight: 500,
                "&:hover": { textDecoration: "underline" },
              }}
            >
              Ainda não tens uma conta? Regista-te aqui
            </Link>
          </Box>
        </Box>
      </Box>
    </Container>
  );
};

export default LoginUI;

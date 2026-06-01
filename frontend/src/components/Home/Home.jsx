import React, { useContext } from "react";
import {
  Box, Typography, Container, Paper, Grid, Card,
  CardContent, Divider, Chip
} from "@mui/material";
import BuildIcon from "@mui/icons-material/Build";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import AssignmentIcon from "@mui/icons-material/Assignment";
import ScheduleIcon from "@mui/icons-material/Schedule";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { AuthContext } from "../../contexts/AuthContext";

const featureCards = [
  {
    icon: <DirectionsCarIcon sx={{ fontSize: 40, color: "#1a1a2e" }} />,
    title: "Gestão de Veículos",
    desc: "Registe e gira todos os seus veículos numa plataforma centralizada.",
  },
  {
    icon: <BuildIcon sx={{ fontSize: 40, color: "#1a1a2e" }} />,
    title: "Serviços Especializados",
    desc: "Consulte o catálogo completo de serviços e preços da oficina.",
  },
  {
    icon: <AssignmentIcon sx={{ fontSize: 40, color: "#1a1a2e" }} />,
    title: "Pedidos Online",
    desc: "Solicite reparações e acompanhe o estado dos seus pedidos em tempo real.",
  },
  {
    icon: <ScheduleIcon sx={{ fontSize: 40, color: "#1a1a2e" }} />,
    title: "Horário de Atendimento",
    desc: "Seg–Sex: 09h–18h30  |  Sábado: 09h–13h  |  Domingo: Encerrado",
  },
];

const Home = () => {
  const { user } = useContext(AuthContext);

  return (
    <Container maxWidth="lg" sx={{ py: 2 }}>
      <Paper
        elevation={3}
        sx={{
          p: { xs: 3, md: 5 },
          mb: 4,
          borderRadius: 3,
          background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)",
          color: "#fff",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
          <BuildIcon sx={{ fontSize: 48 }} />
          <Box>
            <Typography variant="h4" fontWeight={700}>
              Oficina ProP3
            </Typography>
            <Typography variant="subtitle1" sx={{ opacity: 0.85 }}>
              Soluções profissionais para o seu veículo
            </Typography>
          </Box>
        </Box>
        <Divider sx={{ borderColor: "rgba(255,255,255,0.2)", mb: 2 }} />
        <Typography variant="h6">
          {user?.nome ? `Bem-vindo de volta, ${user.nome}!` : "Bem-vindo à Oficina ProP3!"}
        </Typography>
        <Typography variant="body1" sx={{ mt: 1, opacity: 0.9, maxWidth: 600 }}>
          Projeto desenvolvido no âmbito da UC de Programação III — aplicação full stack PERN
          com interface React e API RESTful.
        </Typography>
      </Paper>
      <Typography variant="h6" fontWeight={600} sx={{ mb: 2, color: "text.secondary" }}>
        O que pode fazer nesta plataforma
      </Typography>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {featureCards.map((card) => (
          <Grid item xs={12} sm={6} md={3} key={card.title}>
            <Card
              elevation={2}
              sx={{
                height: "100%",
                borderRadius: 3,
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": { transform: "translateY(-4px)", boxShadow: 6 },
              }}
            >
              <CardContent sx={{ textAlign: "center", p: 3 }}>
                <Box sx={{ mb: 2 }}>{card.icon}</Box>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  {card.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {card.desc}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Paper elevation={1} sx={{ p: 3, borderRadius: 3, display: "flex", alignItems: "flex-start", gap: 2 }}>
        <LocationOnIcon sx={{ color: "#1a1a2e", mt: 0.3, flexShrink: 0 }} />
        <Box>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Localização
          </Typography>
          <Typography color="text.secondary">
            Rua Barca Ribeira de Eiras, 35 — Coimbra
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Home;

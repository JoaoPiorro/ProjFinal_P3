import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";

const LoadingScreen = () => (
  <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
    <CircularProgress />
  </Box>
);

export const ProtectedRoute = () => {
  const { token, isLoading } = useAuth();
  if (isLoading) return <LoadingScreen />;
  return token ? <Outlet /> : <Navigate to="/login" replace />;
};


export const AdminRoute = () => {
  const { token, user, isLoading } = useAuth();
  if (isLoading) return <LoadingScreen />;
  if (!token) return <Navigate to="/login" replace />;

  if (user && user.role && user.role !== "admin") return <Navigate to="/home" replace />;
  return <Outlet />;
};
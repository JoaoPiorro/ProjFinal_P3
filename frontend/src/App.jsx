import { Routes, Route } from "react-router-dom";
import LoginUI from "./components/Login/LoginUI";
import RegisterUI from "./components/Register/RegisterUI";
import Home from "./components/Home/Home";
import PageNotFound from "./components/PageNotFound/PageNotFound";
import Layout from "./pages/index";
import VeiculosTable from "./components/Veiculos/VeiculosTable";
import VeiculoForm from "./components/Veiculos/VeiculoForm";
import ServicosTable from "./components/Servicos/ServicosTable";
import PedidosTable from "./components/Pedidos/PedidosTable";
import PedidoForm from "./components/Pedidos/PedidoForm";
import AdminDashboard from "./components/Admin/AdminDashboard";
import Perfil from "./components/Perfil/Perfil";
import { ProtectedRoute, AdminRoute } from "./components/ProtectedRoute";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginUI />} />
      <Route path="/login" element={<LoginUI />} />
      <Route path="/register" element={<RegisterUI />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/veiculos">
            <Route index element={<VeiculosTable />} />
            <Route path="criar" element={<VeiculoForm />} />
            <Route path="editar/:id" element={<VeiculoForm />} />
          </Route>

          <Route path="/servicos">
            <Route index element={<ServicosTable />} />
          </Route>

          <Route path="/pedidos">
            <Route index element={<PedidosTable />} />
            <Route path="criar" element={<PedidoForm />} />
          </Route>

          <Route path="/perfil" element={<Perfil />} />

          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default App;
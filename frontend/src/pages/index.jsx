import { Outlet } from "react-router-dom";
import NavBar from "../components/Navbar/Navbar";
import { Box, Toolbar } from "@mui/material";

const Layout = () => (
  <>
    <NavBar />
    <Toolbar />
    <Box component="main" sx={{ p: { xs: 2, md: 3 }, minHeight: "calc(100vh - 64px)" }}>
      <Outlet />
    </Box>
  </>
);

export default Layout;

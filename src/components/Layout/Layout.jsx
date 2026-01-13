import { Box } from "@mui/material";
import Sidebar from "../../scenes/global/Sidebar";
import { Outlet } from "react-router-dom";
import Navbar from './../../scenes/global/Navbar';
export default function Layout() {
  return (
    <Box display="flex" height="100vh">
      <Sidebar/>
      <Box flexGrow={1} display="flex" flexDirection="column">
        <Navbar />
        <Box flexGrow={1} p={2} overflow="auto">
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}

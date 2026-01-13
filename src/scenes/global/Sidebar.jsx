import {  ProSidebar,  Menu, MenuItem, SidebarHeader, SidebarContent,} from "react-pro-sidebar";
import { Box, Typography, IconButton, useTheme,} from "@mui/material";
import { tokens } from "../../theme";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import DiamondOutlinedIcon from "@mui/icons-material/DiamondOutlined";
import PieChartIcon from "@mui/icons-material/PieChart";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import MenuIcon from "@mui/icons-material/Menu";

export default function SidebarComponent() {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(false);

  const iconColor =
    theme.palette.mode === "dark"
      ? colors.gold[200]
      : colors.gold[700];

  const Item = ({ to, icon, label }) => (
    <MenuItem
      active={location.pathname === to}
      onClick={() => navigate(to)}
      style={{ padding: "6px 16px", cursor: "pointer" }}
    >
      <Box
        display="flex"
        alignItems="center"
        justifyContent={collapsed ? "center" : "flex-start"}
        gap={collapsed ? 0 : 1.5}
      >
        {icon}
        {!collapsed && (
          <Typography fontSize="0.9rem" color={colors.text.primary}>
            {t(label)}
          </Typography>
        )}
      </Box>
    </MenuItem>
  );

  return (
    <ProSidebar
      collapsed={collapsed}
      rtl={i18n.language === "ar"}
      breakPoint="md"
      onToggle={(value) => setCollapsed(value)}
      width="200px"
      collapsedWidth="64px"
      style={{
        height: "100vh",
        position: "sticky",
        top: 0,
        borderRight: `1px solid ${colors.border}`,
        backgroundColor: colors.background.muted,
      }}
    >
      <SidebarHeader>
        <Box
          display="flex"
          alignItems="center"
          justifyContent={collapsed ? "center" : "space-between"}
          px={2}
          py={2}
          borderBottom={`1px solid ${colors.border}`}
        >
          {!collapsed && (
            <Box display="flex" alignItems="center" gap={1}>
              <DiamondOutlinedIcon sx={{ color: iconColor }} />
              <Typography fontWeight="bold" color={colors.text.primary}>
                GoldTheMoon
              </Typography>
            </Box>
          )}

          <IconButton
            size="small"
            onClick={() => setCollapsed(!collapsed)}
            sx={{ color: colors.text.primary }}
          >
            <MenuIcon />
          </IconButton>
        </Box>
      </SidebarHeader>
      <SidebarContent>
        <Menu iconShape="circle">
          <Item
            to="/"
            icon={<DashboardOutlinedIcon sx={{ fontSize: 20, color: iconColor }} />}
            label="dashboard"
          />
          <Item
            to="/about-us"
            icon={<InfoOutlinedIcon sx={{ fontSize: 20, color: iconColor }} />}
            label="About_Us"
          />
          <Item
            to="/reporting"
            icon={<PieChartIcon sx={{ fontSize: 20, color: iconColor }} />}
            label="reporting"
          />
          <Item
            to="/lineCharts"
            icon={<ShowChartIcon sx={{ fontSize: 20, color: iconColor }} />}
            label="LineCharts"
          />
          <Item
            to="/barCharts"
            icon={<BarChartOutlinedIcon sx={{ fontSize: 20, color: iconColor }} />}
            label="Price_Year"
          />

          {!collapsed && (
            <Box px={2} py={1}>
              <Typography
                fontSize="0.75rem"
                fontWeight="bold"
                color={colors.gold[400]}
              >
                {t("Account")}
              </Typography>
            </Box>
          )}

          <Item
            to="/profile"
            icon={<PersonOutlinedIcon sx={{ fontSize: 20, color: iconColor }} />}
            label="profile"
          />
          <Item
            to="/support"
            icon={<SupportAgentOutlinedIcon sx={{ fontSize: 20, color: iconColor }} />}
            label="support"
          />
        </Menu>
      </SidebarContent>
    </ProSidebar>
  );
}

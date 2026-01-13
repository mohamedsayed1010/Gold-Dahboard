import { Box, IconButton, useTheme, InputBase, Typography, Menu, MenuItem } from "@mui/material";
import { useContext, useState, useEffect } from "react";
import { ColorModeContext } from "../../context/ColorModeContext";
import { tokens } from "../../theme";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import SearchIcon from "@mui/icons-material/Search";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";

export default function Navbar({ onSidebarToggle }) {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const { mode, toggleColorMode } = useContext(ColorModeContext);
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const [anchorEl, setAnchorEl] = useState(null);
  const [lang, setLang] = useState("en");
  const open = Boolean(anchorEl);

  useEffect(() => {
    document.body.style.backgroundColor = colors.background.DEFAULT;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [colors, lang]);

  const handleLangOpen = (event) => setAnchorEl(event.currentTarget);
  const handleLangClose = () => setAnchorEl(null);
  const changeLanguage = (lng) => {
    setLang(lng);
    i18n.changeLanguage(lng);
    handleLangClose();
  };

  const pageTitle = () => {
    switch (location.pathname) {
      case "/":
        return t("dashboard");
      case "/about-us":
        return t("About_Us");
      case "/reporting":
        return t("reporting");
      case "/barCharts":
        return t("Price_Year");
      case "/lineCharts":
        return t("LineCharts");
      case "/profile":
        return t("profile");
      case "/support":
        return t("support");
      default:
        return t("dashboard");
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      p={1.5}
      bgcolor={colors.background.DEFAULT}
      borderBottom={`1px solid ${colors.border}`}
      position="sticky"
      top={0}
      zIndex={1500}
    >

      <Typography variant="h3" color={colors.text.primary} mr={1}>
        {pageTitle()}
      </Typography>

      <Box display="flex" alignItems="center" gap={1}>
        <Box display="flex" alignItems="center" px={1} py={0.5} border={`1px solid ${colors.border}`} borderRadius="6px" onClick={handleLangOpen} sx={{ cursor: "pointer" }}>
          <LanguageOutlinedIcon sx={{ color: colors.text.primary, fontSize: 20 }} />
          <Typography variant="h6" sx={{ ml: 0.5, color: colors.text.primary }}>
            {lang.toUpperCase()}
          </Typography>
        </Box>

        <Menu anchorEl={anchorEl} open={open} onClose={handleLangClose}>
          <MenuItem onClick={() => changeLanguage("en")}>English</MenuItem>
          <MenuItem onClick={() => changeLanguage("ar")}>العربية</MenuItem>
        </Menu>

        <Box display="flex" alignItems="center" bgcolor={mode==="dark"?colors.background.card:colors.gold[400]} px={1.5} py={0.5} borderRadius="6px" border={`1px solid ${colors.border}`}>
          <SearchIcon sx={{ color: colors.text.primary }} />
          <InputBase placeholder={t("search")} sx={{ ml: 1, color: colors.text.primary }} />
        </Box>

        <IconButton onClick={toggleColorMode} sx={{ color: colors.text.primary }}>
          {mode === "dark" ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
        </IconButton>

        <IconButton sx={{ color: colors.text.primary }}>
          <NotificationsOutlinedIcon />
        </IconButton>
      </Box>
    </Box>
  );
}

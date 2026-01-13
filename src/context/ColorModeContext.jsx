import { createContext, useState, useMemo } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { themeSettings } from "../theme"; 

export const ColorModeContext = createContext();

export default function ColorModeContextProvider({ children }) {
  const [mode, setMode] = useState("dark");

  const toggleColorMode = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

 
  const theme = useMemo(() => themeSettings(mode), [mode]);

  return (
    <ColorModeContext.Provider value={{ mode, toggleColorMode }}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ColorModeContext.Provider>
  );
}

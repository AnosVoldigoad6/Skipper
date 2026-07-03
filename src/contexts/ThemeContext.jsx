import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

const STORAGE_KEY = "theme";

const ThemeModeContext = createContext({
  mode: "light",
  toggleMode: () => {},
});

// Читаем сохранённую тему один раз при инициализации, чтобы не было "мигания" темы при загрузке.
const getInitialMode = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export const AppThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(getInitialMode);

  // Синхронизируем localStorage и Tailwind (класс "dark" на <html>) при каждом изменении темы.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, mode);
    document.documentElement.classList.toggle("dark", mode === "dark");
  }, [mode]);

  const toggleMode = () => setMode((prev) => (prev === "light" ? "dark" : "light"));

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: "#2563EB" },
          background: {
            default: mode === "dark" ? "#1b2226" : "#F5F8FC",
            paper: mode === "dark" ? "#2c353a" : "#ffffff",
          },
          text: {
            primary: mode === "dark" ? "#ffffff" : "#0D233B",
          },
        },
        shape: { borderRadius: 12 },
        typography: { fontFamily: "inherit" },
      }),
    [mode]
  ); 

  const value = useMemo(() => ({ mode, toggleMode }), [mode]);

  return (
    <ThemeModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
};

export const useThemeMode = () => useContext(ThemeModeContext);

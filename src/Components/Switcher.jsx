import Switch from "@mui/material/Switch";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import Stack from "@mui/material/Stack";
import { useThemeMode } from "../contexts/ThemeContext";

// Переключатель темы на MUI Switch. Состояние живёт в ThemeContext
// (там же оно сохраняется в localStorage и синхронизируется с Tailwind).
export default function Switcher() {
  const { mode, toggleMode } = useThemeMode();
  const isDark = mode === "dark";

  return (
    <Stack direction="row" alignItems="center" spacing={0.5}>
      <LightModeIcon sx={{ fontSize: 18, color: isDark ? "text.disabled" : "#F59E0B" }} />
      <Switch
        checked={isDark}
        onChange={toggleMode}
        size="small"
        color="primary"
        inputProps={{ "aria-label": "Переключить тему" }}
      />
      <DarkModeIcon sx={{ fontSize: 18, color: isDark ? "#93C5FD" : "text.disabled" }} />
    </Stack>
  );
}

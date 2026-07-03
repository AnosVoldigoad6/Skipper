import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { useTranslation } from "react-i18next";

const LANGUAGES = [
  { code: "ru", label: "RU" },
  { code: "en", label: "EN" },
];

const LanguageSelect = () => {
  const { i18n } = useTranslation();

  const handleChange = (event) => {
    i18n.changeLanguage(event.target.value);
    localStorage.setItem("lang", event.target.value);
  };

  return (
    <Select
      value={i18n.resolvedLanguage || i18n.language || "ru"}
      onChange={handleChange}
      size="small"
      variant="standard"
      disableUnderline
      sx={{
        fontSize: "14px",
        fontWeight: 600,
        color: "text.primary",
        "& .MuiSelect-select": { paddingY: 0, paddingRight: "24px !important" },
      }}
    >
      {LANGUAGES.map((lng) => (
        <MenuItem key={lng.code} value={lng.code} sx={{ fontSize: "14px" }}>
          {lng.label}
        </MenuItem>
      ))}
    </Select>
  );
};

export default LanguageSelect;

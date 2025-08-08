import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#003366", // Azul Marino UPNFM
    },
    secondary: {
      main: "#FF6600", // Naranja UPNFM
    },
    background: {
      default: "#F4F4F4", // Color de fondo opcional
    },
    text: {
      primary: "#000000", // Texto negro
      secondary: "#FFFFFF", // Texto blanco
    },
  },
});

export default theme;

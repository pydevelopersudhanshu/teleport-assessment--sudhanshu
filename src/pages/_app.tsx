import '../styles/globals.css';
import type { AppProps } from "next/app";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#52c4ff" },
    background: {
      default: "#060d1a",
      paper: "#0a1223",
    },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          background: "#0d1929",
          border: "1px solid rgba(82,196,255,0.12)",
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontFamily: "'DM Mono', monospace",
          fontSize: "12px",
          "&:hover": { background: "rgba(82,196,255,0.08)" },
          "&.Mui-selected": {
            background: "rgba(82,196,255,0.12)",
            "&:hover": { background: "rgba(82,196,255,0.16)" },
          },
        },
      },
    },
    MuiPickersDay: {
      styleOverrides: {
        root: {
          fontFamily: "'DM Mono', monospace",
          fontSize: "12px",
          "&.Mui-selected": {
            background: "#52c4ff",
            color: "#060d1a",
          },
        },
      },
    },
  },
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Component {...pageProps} />
      </LocalizationProvider>
    </ThemeProvider>
  );
}

import CssBaseline from "@mui/material/CssBaseline";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

const theme = createTheme({
	palette: {
		mode: "dark",
		background: {
			default: "#0B0F19",
			paper: "#111827",
		},
		text: {
			primary: "#F1F5F9",
			secondary: "#B5C0CE",
		},
		primary: {
			main: "#10B981",
			light: "#34D399",
			dark: "#059669",
		},
		secondary: {
			main: "#F59E0B",
		},
		divider: "#FFFFFF14",
	},
	typography: {
		fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
		button: {
			textTransform: "none",
			fontWeight: 600,
		},
	},
	shape: {
		borderRadius: 10,
	},
});

ReactDOM.createRoot(document.getElementById("root")).render(
	<React.StrictMode>
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<App />
		</ThemeProvider>
	</React.StrictMode>,
);

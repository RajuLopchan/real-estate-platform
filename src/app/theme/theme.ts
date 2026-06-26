import { createTheme } from "@mui/material";

const theme = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: "#2563EB",
            light: "#3B82F6",
            dark: "#1D4ED8",
            contrastText: "#fff",
        },
        secondary: {
            main: "#7C3AED",
            contrastText: "#fff",
        },
        error: { main: "#DC2626" },
        warning: { main: "#D97706" },
        success: { main: "#16A34A" },
        info: { main: "#0284C7" },
        background: {
            default: "#F8FAFC",
            paper: "#FFFFFF",
        },
        text: {
            primary: "#0F172A",
            secondary: "#64748B",
            disabled: "#94A3B8",
        },
        divider: "#E2E8F0",
        grey: {
            50: "#F8FAFC",
            100: "#F1F5F9",
            200: "#E2E8F0",
            300: "#CBD5E1",
            400: "#94A3B8",
            500: "#64748B",
            600: "#475569",
            700: "#334155",
            800: "#1E293B",
            900: "#0F172A",
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        fontSize: 14,
        h1: { fontSize: 32, fontWeight: 700, lineHeight: 1.25, letterSpacing: "-0.02em" },
        h2: { fontSize: 28, fontWeight: 700, lineHeight: 1.3, letterSpacing: "-0.01em" },
        h3: { fontSize: 24, fontWeight: 600, lineHeight: 1.35 },
        h4: { fontSize: 20, fontWeight: 600, lineHeight: 1.4 },
        h5: { fontSize: 18, fontWeight: 600, lineHeight: 1.45 },
        h6: { fontSize: 16, fontWeight: 600, lineHeight: 1.5 },
        subtitle1: { fontSize: 15, fontWeight: 500, lineHeight: 1.5 },
        subtitle2: { fontSize: 13, fontWeight: 600, lineHeight: 1.5, letterSpacing: "0.01em" },
        body1: { fontSize: 14, fontWeight: 400, lineHeight: 1.6 },
        body2: { fontSize: 13, fontWeight: 400, lineHeight: 1.6 },
        caption: { fontSize: 12, fontWeight: 400, lineHeight: 1.5, color: "#64748B" },
        overline: {
            fontSize: 11,
            fontWeight: 600,
            lineHeight: 1.5,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
        },
        button: { fontSize: 14, fontWeight: 600, letterSpacing: "0.01em", textTransform: "none" },
    },
    shape: { borderRadius: 8 },
    shadows: [
        "none",
        "0 1px 2px rgba(15,23,42,0.06)",
        "0 1px 4px rgba(15,23,42,0.08)",
        "0 2px 8px rgba(15,23,42,0.08)",
        "0 4px 16px rgba(15,23,42,0.08)",
        "0 8px 24px rgba(15,23,42,0.10)",
        "0 12px 32px rgba(15,23,42,0.12)",
        "0 16px 40px rgba(15,23,42,0.12)",
        "0 20px 48px rgba(15,23,42,0.14)",
        "0 24px 56px rgba(15,23,42,0.14)",
        "0 28px 64px rgba(15,23,42,0.16)",
        "0 32px 72px rgba(15,23,42,0.16)",
        "0 36px 80px rgba(15,23,42,0.18)",
        "0 40px 88px rgba(15,23,42,0.18)",
        "0 44px 96px rgba(15,23,42,0.20)",
        "0 48px 104px rgba(15,23,42,0.20)",
        "0 52px 112px rgba(15,23,42,0.22)",
        "0 56px 120px rgba(15,23,42,0.22)",
        "0 60px 128px rgba(15,23,42,0.24)",
        "0 64px 136px rgba(15,23,42,0.24)",
        "0 68px 144px rgba(15,23,42,0.26)",
        "0 72px 152px rgba(15,23,42,0.26)",
        "0 76px 160px rgba(15,23,42,0.28)",
        "0 80px 168px rgba(15,23,42,0.28)",
        "0 84px 176px rgba(15,23,42,0.30)",
    ],
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                "*": { boxSizing: "border-box" },
                body: { backgroundColor: "#F8FAFC" },
                "::-webkit-scrollbar": { width: 6, height: 6 },
                "::-webkit-scrollbar-track": { background: "transparent" },
                "::-webkit-scrollbar-thumb": { background: "#CBD5E1", borderRadius: 3 },
                "::-webkit-scrollbar-thumb:hover": { background: "#94A3B8" },
            },
        },
        MuiButton: {
            defaultProps: { disableElevation: true },
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    fontWeight: 600,
                    fontSize: 14,
                    padding: "8px 18px",
                    transition: "all 150ms ease",
                },
                contained: {
                    boxShadow: "none",
                    "&:hover": { boxShadow: "0 2px 8px rgba(37,99,235,0.30)" },
                    "&:active": { transform: "scale(0.98)" },
                },
                outlined: {
                    borderColor: "#E2E8F0",
                    "&:hover": { borderColor: "#2563EB", backgroundColor: "#EFF6FF" },
                },
                sizeLarge: { padding: "10px 24px", fontSize: 15 },
                sizeSmall: { padding: "5px 12px", fontSize: 13 },
            },
        },
        MuiCard: {
            defaultProps: { elevation: 0 },
            styleOverrides: {
                root: {
                    border: "1px solid #E2E8F0",
                    borderRadius: 12,
                    boxShadow: "none",
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: { fontWeight: 600, fontSize: 12, borderRadius: 6 },
                sizeSmall: { height: 22, fontSize: 11, fontWeight: 600 },
            },
        },
        MuiTableCell: {
            styleOverrides: {
                root: { borderColor: "#F1F5F9", fontSize: 13, padding: "12px 16px" },
                head: {
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "#64748B",
                    backgroundColor: "#F8FAFC",
                    borderBottom: "1px solid #E2E8F0",
                },
            },
        },
        MuiTableRow: {
            styleOverrides: {
                root: {
                    "&:last-child td": { borderBottom: "none" },
                    "&:hover": { backgroundColor: "#F8FAFC" },
                },
            },
        },
        MuiTextField: {
            defaultProps: { variant: "outlined", size: "small" },
            styleOverrides: {
                root: {
                    "& .MuiOutlinedInput-root": {
                        borderRadius: 8,
                        fontSize: 14,
                        backgroundColor: "#fff",
                        "& fieldset": { borderColor: "#E2E8F0" },
                        "&:hover fieldset": { borderColor: "#94A3B8" },
                        "&.Mui-focused fieldset": { borderColor: "#2563EB", borderWidth: 2 },
                    },
                    "& .MuiInputLabel-root": { fontSize: 14, color: "#64748B" },
                },
            },
        },
        MuiDialog: {
            styleOverrides: {
                paper: { borderRadius: 14, boxShadow: "0 20px 60px rgba(15,23,42,0.18)" },
            },
        },
        MuiDivider: {
            styleOverrides: { root: { borderColor: "#E2E8F0" } },
        },
        MuiLinearProgress: {
            styleOverrides: {
                root: { borderRadius: 99, backgroundColor: "#E2E8F0" },
                bar: { borderRadius: 99 },
            },
        },
        MuiAvatar: {
            styleOverrides: {
                root: { fontWeight: 700, fontSize: 13 },
            },
        },
        MuiAlert: {
            styleOverrides: {
                root: { borderRadius: 10, fontSize: 13 },
            },
        },
        MuiTooltip: {
            styleOverrides: {
                tooltip: {
                    fontSize: 12,
                    fontWeight: 500,
                    backgroundColor: "#1E293B",
                    borderRadius: 6,
                },
            },
        },
        MuiDrawer: {
            styleOverrides: {
                paper: { borderRight: "1px solid #E2E8F0" },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: { boxShadow: "none" },
            },
        },
        MuiMenu: {
            styleOverrides: {
                paper: { borderRadius: 10, border: "1px solid #E2E8F0", boxShadow: "0 8px 24px rgba(15,23,42,0.10)" },
            },
        },
        MuiMenuItem: {
            styleOverrides: {
                root: { fontSize: 14, borderRadius: 6, margin: "2px 6px", padding: "8px 10px" },
            },
        },
        MuiListItemButton: {
            styleOverrides: {
                root: { borderRadius: 8 },
            },
        },
    },
});

export default theme;

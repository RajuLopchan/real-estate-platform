import { CssBaseline, ThemeProvider } from "@mui/material";

import theme from "@/app/theme/theme";

const App = () => (
    <ThemeProvider theme={theme}>
        <CssBaseline />
    </ThemeProvider>
);

export default App;

'use client';
import { useDispatch, useSelector } from "react-redux";
import { Button, Typography, Box } from "@mui/material";
import { toggleTheme } from "../src/store/slices/uiSlice";
import { RootState } from "../src/store/store";

export default function HomePage() {
  const dispatch = useDispatch();
  const darkMode = useSelector((s: RootState) => s.ui.darkMode);

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Typography variant="h4" gutterBottom>
        {darkMode ? "Dark Mode 🌙" : "Light Mode ☀️"}
      </Typography>
      <Button
        variant="contained"
        onClick={() => dispatch(toggleTheme())}
        sx={{ mt: 2 }}
      >
        Toggle Theme
      </Button>
    </Box>
  );
}

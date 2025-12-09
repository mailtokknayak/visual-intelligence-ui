import React from "react";
import { Box, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const navigate = useNavigate();

  return (
    <Box sx={{ mb: 2, display: "flex", gap: 2, justifyContent: "center" }}>
      <Button variant="contained" onClick={() => navigate("/login")}>
        Login
      </Button>

      <Button variant="contained" onClick={() => navigate("/signup")}>
        Signup
      </Button>
    </Box>
  );
}
